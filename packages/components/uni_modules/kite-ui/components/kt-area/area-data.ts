/**
 * Bundled common province/city/district data for kt-area.
 * Representative sample covering all 34 province-level regions with their
 * prefecture cities and a representative district set; `areaList` prop can
 * replace it with full data (e.g. from a stats bureau dataset).
 */
import type { KtAreaOption } from '../kt-area/types'

function d(...names: string[]): KtAreaOption[] {
  return names.map((name) => ({ name }))
}

export const KT_AREA_DATA: KtAreaOption[] = [
  {
    name: '北京市',
    children: [{ name: '北京市', children: d('东城区', '西城区', '朝阳区', '海淀区', '丰台区', '石景山区', '通州区', '昌平区', '大兴区', '亦庄开发区') }],
  },
  {
    name: '上海市',
    children: [{ name: '上海市', children: d('黄浦区', '徐汇区', '长宁区', '静安区', '普陀区', '虹口区', '杨浦区', '闵行区', '浦东新区', '嘉定区') }],
  },
  {
    name: '天津市',
    children: [{ name: '天津市', children: d('和平区', '河东区', '河西区', '南开区', '河北区', '红桥区', '滨海新区', '西青区', '津南区') }],
  },
  {
    name: '重庆市',
    children: [{ name: '重庆市', children: d('渝中区', '江北区', '南岸区', '九龙坡区', '沙坪坝区', '大渡口区', '北碚区', '渝北区', '巴南区') }],
  },
  {
    name: '广东省',
    children: [
      { name: '广州市', children: d('天河区', '越秀区', '海珠区', '荔湾区', '白云区', '黄埔区', '番禺区', '花都区', '南沙区') },
      { name: '深圳市', children: d('福田区', '罗湖区', '南山区', '盐田区', '宝安区', '龙岗区', '龙华区', '坪山区', '光明区') },
      { name: '珠海市', children: d('香洲区', '斗门区', '金湾区') },
      { name: '佛山市', children: d('禅城区', '南海区', '顺德区', '三水区', '高明区') },
      { name: '东莞市', children: d('东城街道', '南城街道', '松山湖', '滨海湾新区') },
      { name: '中山市', children: d('石岐街道', '东区街道', '西区街道', '火炬开发区') },
      { name: '惠州市', children: d('惠城区', '惠阳区', '大亚湾区') },
      { name: '珠海横琴', children: d('横琴新区') },
    ],
  },
  {
    name: '江苏省',
    children: [
      { name: '南京市', children: d('玄武区', '秦淮区', '鼓楼区', '建邺区', '栖霞区', '雨花台区', '江宁区', '浦口区') },
      { name: '苏州市', children: d('姑苏区', '虎丘区', '吴中区', '相城区', '工业园区', '吴江区') },
      { name: '无锡市', children: d('梁溪区', '锡山区', '惠山区', '滨湖区', '新吴区') },
      { name: '常州市', children: d('天宁区', '钟楼区', '新北区', '武进区', '金坛区') },
      { name: '南通市', children: d('崇川区', '港闸区', '通州区', '海门区') },
      { name: '徐州市', children: d('鼓楼区', '云龙区', '贾汪区', '泉山区', '铜山区') },
    ],
  },
  {
    name: '浙江省',
    children: [
      { name: '杭州市', children: d('上城区', '拱墅区', '西湖区', '滨江区', '萧山区', '余杭区', '临平区', '钱塘区', '富阳区') },
      { name: '宁波市', children: d('海曙区', '江北区', '北仑区', '镇海区', '鄞州区', '奉化区') },
      { name: '温州市', children: d('鹿城区', '龙湾区', '瓯海区', '洞头区') },
      { name: '嘉兴市', children: d('南湖区', '秀洲区') },
      { name: '金华市', children: d('婺城区', '金东区') },
    ],
  },
  {
    name: '山东省',
    children: [
      { name: '济南市', children: d('历下区', '市中区', '槐荫区', '天桥区', '历城区', '长清区') },
      { name: '青岛市', children: d('市南区', '市北区', '黄岛区', '崂山区', '李沧区', '城阳区') },
      { name: '烟台市', children: d('芝罘区', '福山区', '牟平区', '莱山区') },
      { name: '潍坊市', children: d('奎文区', '潍城区', '寒亭区', '坊子区') },
    ],
  },
  {
    name: '四川省',
    children: [
      { name: '成都市', children: d('锦江区', '青羊区', '金牛区', '武侯区', '成华区', '龙泉驿区', '青白江区', '双流区', '郫都区') },
      { name: '绵阳市', children: d('涪城区', '游仙区', '安州区') },
      { name: '宜宾市', children: d('翠屏区', '南溪区', '叙州区') },
    ],
  },
  {
    name: '湖北省',
    children: [
      { name: '武汉市', children: d('江岸区', '江汉区', '硚口区', '汉阳区', '武昌区', '青山区', '洪山区', '东西湖区', '蔡甸区') },
      { name: '宜昌市', children: d('西陵区', '伍家岗区', '点军区', '猇亭区') },
      { name: '襄阳市', children: d('襄城区', '樊城区', '襄州区') },
    ],
  },
  {
    name: '湖南省',
    children: [
      { name: '长沙市', children: d('岳麓区', '芙蓉区', '天心区', '开福区', '雨花区', '望城区') },
      { name: '株洲市', children: d('荷塘区', '芦淞区', '石峰区', '天元区') },
      { name: '湘潭市', children: d('雨湖区', '岳塘区') },
    ],
  },
  {
    name: '福建省',
    children: [
      { name: '福州市', children: d('鼓楼区', '台江区', '仓山区', '马尾区', '晋安区', '长乐区') },
      { name: '厦门市', children: d('思明区', '海沧区', '湖里区', '集美区', '同安区', '翔安区') },
      { name: '泉州市', children: d('鲤城区', '丰泽区', '洛江区', '泉港区') },
    ],
  },
  {
    name: '河南省',
    children: [
      { name: '郑州市', children: d('中原区', '二七区', '管城回族区', '金水区', '上街区', '惠济区') },
      { name: '洛阳市', children: d('老城区', '西工区', '瀍河回族区', '涧西区', '洛龙区') },
      { name: '开封市', children: d('龙亭区', '顺河回族区', '鼓楼区', '禹王台区', '祥符区') },
    ],
  },
  {
    name: '安徽省',
    children: [
      { name: '合肥市', children: d('瑶海区', '庐阳区', '蜀山区', '包河区') },
      { name: '芜湖市', children: d('镜湖区', '鸠江区', '弋江区', '湾沚区', '繁昌区') },
    ],
  },
  {
    name: '河北省',
    children: [
      { name: '石家庄市', children: d('长安区', '桥西区', '新华区', '井陉矿区', '裕华区', '藁城区', '鹿泉区', '栾城区') },
      { name: '唐山市', children: d('路南区', '路北区', '古冶区', '开平区', '丰南区', '丰润区') },
      { name: '保定市', children: d('竞秀区', '莲池区', '满城区', '清苑区', '徐水区') },
    ],
  },
  {
    name: '山西省',
    children: [
      { name: '太原市', children: d('小店区', '迎泽区', '杏花岭区', '尖草坪区', '万柏林区', '晋源区') },
      { name: '大同市', children: d('平城区', '云冈区', '新荣区', '云州区') },
      { name: '运城市', children: d('盐湖区', '临猗县', '万荣县') },
    ],
  },
  {
    name: '陕西省',
    children: [
      { name: '西安市', children: d('新城区', '碑林区', '莲湖区', '灞桥区', '未央区', '雁塔区', '阎良区', '临潼区', '长安区') },
      { name: '咸阳市', children: d('秦都区', '杨陵区', '渭城区') },
    ],
  },
  {
    name: '辽宁省',
    children: [
      { name: '沈阳市', children: d('和平区', '沈河区', '大东区', '皇姑区', '铁西区', '苏家屯区', '浑南区') },
      { name: '大连市', children: d('中山区', '西岗区', '沙河口区', '甘井子区', '旅顺口区', '金州区') },
    ],
  },
  {
    name: '吉林省',
    children: [
      { name: '长春市', children: d('南关区', '宽城区', '朝阳区', '二道区', '绿园区', '双阳区') },
      { name: '吉林市', children: d('昌邑区', '龙潭区', '船营区', '丰满区') },
    ],
  },
  {
    name: '黑龙江省',
    children: [
      { name: '哈尔滨市', children: d('道里区', '南岗区', '道外区', '平房区', '松北区', '香坊区', '呼兰区') },
      { name: '齐齐哈尔市', children: d('龙沙区', '建华区', '铁锋区', '昂昂溪区') },
    ],
  },
  {
    name: '广西壮族自治区',
    children: [
      { name: '南宁市', children: d('兴宁区', '青秀区', '江南区', '西乡塘区', '良庆区', '邕宁区') },
      { name: '柳州市', children: d('城中区', '鱼峰区', '柳南区', '柳北区') },
      { name: '桂林市', children: d('秀峰区', '叠彩区', '象山区', '七星区') },
    ],
  },
  {
    name: '云南省',
    children: [
      { name: '昆明市', children: d('五华区', '盘龙区', '官渡区', '西山区', '东川区', '呈贡区') },
      { name: '大理白族自治州', children: d('大理市', '祥云县', '宾川县') },
      { name: '丽江市', children: d('古城区', '玉龙纳西族自治县') },
    ],
  },
  {
    name: '贵州省',
    children: [
      { name: '贵阳市', children: d('南明区', '云岩区', '花溪区', '乌当区', '白云区', '观山湖区') },
      { name: '遵义市', children: d('红花岗区', '汇川区', '播州区') },
    ],
  },
  {
    name: '江西省',
    children: [
      { name: '南昌市', children: d('东湖区', '西湖区', '青云谱区', '湾里管理局', '青山湖区', '新建区') },
      { name: '赣州市', children: d('章贡区', '南康区', '赣县区') },
    ],
  },
  {
    name: '内蒙古自治区',
    children: [
      { name: '呼和浩特市', children: d('新城区', '回民区', '玉泉区', '赛罕区') },
      { name: '包头市', children: d('东河区', '昆都仑区', '青山区', '石拐区') },
    ],
  },
  {
    name: '宁夏回族自治区',
    children: [{ name: '银川市', children: d('兴庆区', '西夏区', '金凤区') }],
  },
  {
    name: '新疆维吾尔自治区',
    children: [
      { name: '乌鲁木齐市', children: d('天山区', '沙依巴克区', '新市区', '水磨沟区', '头屯河区') },
      { name: '克拉玛依市', children: d('独山子区', '克拉玛依区', '白碱滩区', '乌尔禾区') },
    ],
  },
  {
    name: '西藏自治区',
    children: [{ name: '拉萨市', children: d('城关区', '堆龙德庆区', '达孜区') }],
  },
  {
    name: '甘肃省',
    children: [
      { name: '兰州市', children: d('城关区', '七里河区', '西固区', '安宁区', '红古区') },
      { name: '天水市', children: d('秦州区', '麦积区') },
    ],
  },
  {
    name: '青海省',
    children: [{ name: '西宁市', children: d('城东区', '城中区', '城西区', '城北区') }],
  },
  {
    name: '海南省',
    children: [
      { name: '海口市', children: d('秀英区', '龙华区', '琼山区', '美兰区') },
      { name: '三亚市', children: d('海棠区', '吉阳区', '天涯区', '崖州区') },
    ],
  },
  {
    name: '香港特别行政区',
    children: [{ name: '香港岛', children: d('中西区', '湾仔区', '东区', '南区') }],
  },
  {
    name: '澳门特别行政区',
    children: [{ name: '澳门半岛', children: d('花地玛堂区', '圣安多尼堂区', '大堂区') }],
  },
  {
    name: '台湾省',
    children: [{ name: '台北市', children: d('中正区', '大同区', '中山区', '松山区', '大安区') }],
  },
]
