/**
 * 目录镜像工具：把 src 的内容幂等地同步到 dest。
 *
 * - 仅写入新增或内容变化的文件；内容相同则跳过。
 * - 删除 dest 中多余的文件与空目录。
 * - check 模式只检测差异，不落盘；有差异时由调用方决定退出码。
 */
import fs from "node:fs";
import path from "node:path";

function walkFiles(dir, base = dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, base, out);
    } else if (entry.isFile()) {
      out.push(path.relative(base, full).split(path.sep).join("/"));
    }
  }
  return out;
}

function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      removeEmptyDirs(path.join(dir, entry.name));
    }
  }
  if (fs.readdirSync(dir).length === 0) {
    fs.rmdirSync(dir);
  }
}

/**
 * @param {string} src
 * @param {string} dest
 * @param {{ check?: boolean, ignore?: (relativePath: string) => boolean, keep?: (relativePath: string) => boolean }} [options]
 *   - ignore: 过滤源文件（不参与镜像，也不会留在目标目录）
 *   - keep: 目标目录中额外文件（不在源中）的保留谓词，用于保留脚本生成的附加文件
 * @returns {{ copied: number, updated: number, deleted: number, unchanged: number, changed: number, check: boolean, files: string[] }}
 */
export function mirrorDir(src, dest, options = {}) {
  const check = options.check === true;
  const ignore = options.ignore ?? (() => false);
  const keep = options.keep ?? (() => false);
  const stats = { copied: 0, updated: 0, deleted: 0, unchanged: 0, changed: 0, check, files: [] };

  const srcFiles = walkFiles(src)
    .filter((rel) => !ignore(rel))
    .sort();
  const srcSet = new Set(srcFiles);

  for (const rel of srcFiles) {
    const srcFile = path.join(src, rel);
    const destFile = path.join(dest, rel);
    const srcBuf = fs.readFileSync(srcFile);
    let destExists = false;
    let same = false;

    if (fs.existsSync(destFile)) {
      const destStat = fs.statSync(destFile);
      if (destStat.isFile()) {
        destExists = true;
        same = Buffer.compare(srcBuf, fs.readFileSync(destFile)) === 0;
      } else if (!check) {
        fs.rmSync(destFile, { recursive: true, force: true });
      }
    }

    if (same) {
      stats.unchanged += 1;
      continue;
    }

    stats.files.push(rel);
    if (destExists) stats.updated += 1;
    else stats.copied += 1;

    if (!check) {
      fs.mkdirSync(path.dirname(destFile), { recursive: true });
      fs.copyFileSync(srcFile, destFile);
    }
  }

  if (fs.existsSync(dest)) {
    const destFiles = walkFiles(dest).sort();
    for (const rel of destFiles) {
      if (srcSet.has(rel) || keep(rel)) continue;
      stats.deleted += 1;
      stats.files.push(rel);
      if (!check) {
        fs.rmSync(path.join(dest, rel), { force: true });
      }
    }
    if (!check) {
      removeEmptyDirs(dest);
    }
  }

  stats.changed = stats.copied + stats.updated + stats.deleted;
  return stats;
}
