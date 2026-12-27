// English copy for the generated component pages + demo titles/descriptions.
// Keys here mirror component-data.mjs `events/cssVars` rows: [name, params, desc] and
// `slots/methods` rows: [name, desc] (zh rows live in component-data.mjs; the generator picks
// index 2 for events/cssVars and index 1 for slots/methods, using the English copy here).

export const TEMPLATE_EN = {
  tagsLabel: "Tags",
  groupLabel: "Group",
  statusCallout: (status) => `Five platforms: ${status}. [Acceptance criteria](/en/compatibility)`,
  importTitle: "Import {#import}",
  importIntro:
    "Kite UI is distributed as a uni_modules package; components are registered automatically through easycom.",
  importUni: "uni_modules (recommended)",
  importEasycom: "easycom (pages.json)",
  importNpm: "npm (experimental)",
  importFunctional: "Functional API",
  importFunctionalNote:
    "Functional APIs (Toast / Dialog) need their host component mounted on the current page.",
  demosTitle: "Demos {#demos}",
  demosNote:
    "Every demo renders the real component in the playground; the code block is the exact source of the preview.",
  nonH5Note:
    "Native platforms (Android / iOS / HarmonyOS next / WeChat Mini Program) have no live preview in the browser; screenshots and acceptance results are filled in after device testing.",
  demosSection: "Demos",
  apiTitle: "API {#api}",
  propsTitle: "Props {#props}",
  eventsTitle: "Events {#events}",
  slotsTitle: "Slots {#slots}",
  methodsTitle: "Methods {#methods}",
  typesTitle: "Type definitions {#types}",
  themingTitle: "Theming {#theming}",
  themingIntro:
    "Component-level CSS variables (all `--kt-*` tokens). The full token list lives on the theming guide.",
  themingLink: "See [Theming](/en/guide/theming) for the complete token table.",
  compatTitle: "Five-platform compatibility {#compatibility}",
  compatIntro:
    'The single source of truth for status is `packages/components/COMPATIBILITY.md`. Web / H5 is accepted against build `87fcdb4` (2026-12-23, Chromium 153 headless 360×900 DPR1, sampling 320/390/520): 16 cases, 15 A + 1 P2, no FAIL (0 P0/P1). Android / iOS / HarmonyOS next / WeChat Mini Program remain "implemented, pending device acceptance" and must not be marked "passed" before device testing.',
  compatLink: "Status definitions and acceptance criteria: [Compatibility](/en/compatibility).",
  diffTitle: "API differences {#api-diff}",
  diffIntro:
    'Deliberate phase-1 API decisions are maintained in the repository (`packages/components/README.md`, section "API differences (phase 1)"). Component pages only reference the entry numbers.',
  faqTitle: "FAQ {#faq}",
  relatedTitle: "Related {#related}",
  param: "Prop",
  description: "Description",
  type: "Type",
  default: "Default",
  event: "Event",
  callback: "Callback params",
  slotName: "Name",
  scope: "Scope",
  method: "Method",
  methodDesc: "Description",
  platform: "Platform",
  status: "Status",
  notes: "Differences / Notes",
  none: "None",
  customClassNote:
    "All components also accept `custom-class` and `custom-style` (kebab-case attributes are normalized to `customClass` / `customStyle` in templates; `externalClass` requires uni-app X style isolation 2.0 and is not supported in phase 1).",
  noCssVars:
    "This component only consumes semantic tokens (`--kt-*`, see [Theming](/en/guide/theming)); it defines no component-level CSS variables.",
  relatedLinks: [
    ["[Compatibility](/en/compatibility)"],
    ["[Theming](/en/guide/theming) · [Dark mode](/en/guide/dark-mode) · [I18n](/en/guide/i18n)"],
    ["Bugs and requests: [GitHub Issues](https://github.com/pangxieju/kite-ui/issues)"],
  ],
};

// route.block -> { title, desc } (English)
export const DEMO_EN = {
  "button.types": {
    title: "Button types",
    desc: "`type` accepts default / primary / success / warning / danger / text.",
  },
  "button.plain": {
    title: "Plain button",
    desc: "`plain`: transparent background with type-colored border and text.",
  },
  "button.sizes": { title: "Button sizes", desc: "large 50 / default 44 / small 32 / mini 24." },
  "button.shape": {
    title: "Shape and icon buttons",
    desc: "`round` pill, `square` right angles, `block` full width, `icon-only` icon-only button.",
  },
  "button.icon-loading": {
    title: "Icon and loading",
    desc: "`icon` renders a leading icon; a loading button shows a spinner and does not emit click.",
  },
  "button.disabled-block": {
    title: "Disabled",
    desc: "`disabled`: 0.5 opacity and no click event.",
  },
  "button.color": {
    title: "Custom color",
    desc: "Phase 1 has no `color` prop; override the background with `custom-style` (see the API difference entry).",
  },
  "cell.basic": {
    title: "Basic usage",
    desc: "CellGroup provides the group title and borders; Cell supports title / label / value / icon.",
  },
  "cell.clickable": {
    title: "Clickable and arrow",
    desc: "`clickable` / `isLink` appends the arrow and emits click.",
  },
  "cell.disabled": { title: "Disabled", desc: "`disabled`: 0.5 opacity, click is not emitted." },
  "cell.inset": {
    title: "Inset group and slots",
    desc: "`inset` rounded group, `size=large`, #title slot and the default slot.",
  },
  "cell.value-slot": {
    title: "Custom value slot",
    desc: "The #value slot takes precedence over the value prop.",
  },
  "icon.basic": {
    title: "All icons",
    desc: "30 semantic icons in phase 1, 16px by default; color inherits the surrounding text color.",
  },
  "icon.sizes": { title: "Size scale", desc: "12 / 16 / 22 / 28 / 32." },
  "icon.color-badge": {
    title: "Color and dot",
    desc: "`color` accepts any CSS color; `dot` shows an 8px red dot.",
  },
  "icon.src": {
    title: "Image fallback",
    desc: "When the icon name is unknown or the font is unavailable, render the `src` image.",
  },
  "popup.position": {
    title: "Position",
    desc: "center / bottom / top / left / right; radius and safe area are handled automatically.",
  },
  "popup.round": {
    title: "Round and square",
    desc: "`round` defaults to false (square); `round=true` renders rounded corners.",
  },
  "popup.overlay": {
    title: "Overlay and close events",
    desc: "With `close-on-click-overlay=false` only the button closes it; open / closed / clickOverlay events.",
  },
  "popup.options": {
    title: "Transition duration",
    desc: "`duration` is in seconds; 0 shows/hides immediately.",
  },
  "popup.closeable": {
    title: "Closeable",
    desc: "`closeable` shows a 22px close icon in the top-right corner; clicking it emits close and hides the popup.",
  },
  "toast.basic": {
    title: "Basic usage",
    desc: "Mount the `<kt-toast>` host then call the functional API; closes after 2000ms by default.",
  },
  "toast.position": {
    title: "Position",
    desc: "position accepts center (default) / top / bottom.",
  },
  "toast.status": {
    title: "Status",
    desc: "loading / success / fail; loading does not auto-close and blocks clicks by default.",
  },
  "toast.options": {
    title: "Forbid click and duration",
    desc: "`forbidClick` blocks the page while shown; a new toast replaces the previous one and restarts the timer.",
  },
  "dialog.functional": {
    title: "Functional API",
    desc: "showDialog shows an alert; showConfirmDialog shows cancel + confirm and resolves to 'confirm' | 'cancel'.",
  },
  "dialog.before-close": {
    title: "Async beforeClose",
    desc: "Returning a Promise puts the confirm button into a loading state and prevents double clicks.",
  },
  "dialog.component": {
    title: "Component usage",
    desc: "Control visibility with v-model:show; supports title / message / show-cancel-button and confirm / cancel events.",
  },
  "row-col.basic": {
    title: "Basic grid",
    desc: "24-column grid; set the column width with `span`.",
  },
  "row-col.gutter": {
    title: "Column gutter",
    desc: "`gutter` adds a row negative margin and column padding.",
  },
  "row-col.justify-offset": {
    title: "Justify and offset",
    desc: "`justify` / `align` control alignment; `offset` shifts by columns.",
  },
  "space.sizes": { title: "Size scale", desc: "small 4 / default 8 / large 12." },
  "space.direction": {
    title: "Direction and alignment",
    desc: "`direction=column` stacks vertically, `align` controls cross-axis alignment, `wrap` allows wrapping.",
  },
  "text.text-basic": {
    title: "Type and style",
    desc: "type supports default / primary / success / warning / danger / secondary / plain / strong / italic.",
  },
  "text.text-sizes": { title: "Sizes", desc: "xs..display scale or a numeric px value." },
  "text.text-clamp": {
    title: "Single-line ellipsis",
    desc: "`ellipsis` with rows=1 (default): single-line ellipsis.",
  },
  "text.text-clamp-2": {
    title: "Two-line ellipsis",
    desc: "`ellipsis` + rows=2 truncates after two lines (degrades to single-line where max-lines is unsupported).",
  },
  "text.text-clamp-3": {
    title: "Three-line ellipsis",
    desc: "`ellipsis` + rows=3 truncates after three lines (degrades to single-line where max-lines is unsupported).",
  },
  "text.text-disabled": { title: "Disabled", desc: "`type=disabled` uses --kt-text-color-4." },
  "divider.divider-basic": {
    title: "Basic usage",
    desc: "Horizontal divider with 16px horizontal margins.",
  },
  "divider.divider-content": {
    title: "Content position",
    desc: "`content` or the default slot provides the text; `content-position` controls left / center / right.",
  },
  "divider.divider-dashed": {
    title: "Dashed",
    desc: "`dashed` uses border-style: dashed (verify per platform).",
  },
  "divider.divider-vertical": {
    title: "Vertical",
    desc: "`vertical`: 1px wide, 1em high, 8px horizontal margins.",
  },
  "tag.tag-types": {
    title: "Types and plain",
    desc: "default / primary / success / warning / danger; solid and plain variants.",
  },
  "tag.tag-sizes": { title: "Sizes", desc: "large: 32px high, 14px font size." },
  "tag.tag-round": { title: "Round", desc: "`round` uses --kt-radius-max." },
  "tag.tag-closeable": {
    title: "Closeable",
    desc: "`closeable` shows a 12px close icon and emits close.",
  },
  "badge.badge-basic": {
    title: "Numbers and max",
    desc: "`max` defaults to 99 (larger values render 99+); content=0 hides the badge when show-zero=false.",
  },
  "badge.badge-dot": { title: "Dot", desc: "`dot` shows an 8×8 red dot." },
  "badge.badge-color": {
    title: "Color",
    desc: "`color` overrides the background (default --kt-danger-color).",
  },
  "badge.badge-standalone": {
    title: "Standalone",
    desc: "Without children the badge renders on its own.",
  },
  "badge.badge-wrapper": {
    title: "Wrapped badge",
    desc: "With children the badge is absolutely positioned at the top-right corner.",
  },
  "image.image-basic": {
    title: "Basic and fit",
    desc: "fit supports fill / contain / cover (none and scale-down map to uni image modes).",
  },
  "image.image-round": {
    title: "Radius and circle",
    desc: "`radius` sets pixel/px radius; `round` renders a 50% circle.",
  },
  "image.image-loading-error": {
    title: "Loading and error placeholders",
    desc: "Shows a loading placeholder, a failure placeholder and emits error; `lazy-load` only works inside page / scroll-view.",
  },
  "image.image-slots": {
    title: "Custom slots",
    desc: "`#error` customizes the failure placeholder (no `#loading` slot in phase 1).",
  },
  "empty.empty-basic": {
    title: "Default illustration",
    desc: "Default 160×160 illustration that switches light/dark assets with the resolved ConfigProvider theme.",
  },
  "empty.empty-custom-image": {
    title: "Custom image",
    desc: "The `image` prop or #image slot fully replaces the default illustration.",
  },
  "empty.empty-action": {
    title: "Bottom action",
    desc: "`description` overrides the text (default from locale); the default slot hosts action buttons.",
  },
  "grid.basic": { title: "Basic usage", desc: "4-column grid with borders." },
  "grid.clickable": {
    title: "Clickable and badge",
    desc: "`clickable` makes every item clickable; items support `badge` and `dot`.",
  },
  "grid.column-num": {
    title: "Column count",
    desc: "`column-num` supports any count such as 3 or 5.",
  },
  "grid.gutter": { title: "Gutter", desc: "`gutter` is the horizontal padding of each item." },
  "grid.square": {
    title: "Square grid",
    desc: "`square` keeps a fixed 1:1 cell (padding-top: 100%, min-height: 88px fallback); at narrow widths prefer icon-only to avoid vertical text overflow.",
  },
  "collapse.basic": {
    title: "Basic usage",
    desc: "v-model is a string[]; click a title to toggle.",
  },
  "collapse.default-open": {
    title: "Default open",
    desc: "Initialize v-model with `['1']` to open an item.",
  },
  "collapse.disabled": {
    title: "Disabled",
    desc: "Disabled items use 0.5 opacity and ignore clicks.",
  },
  "collapse.accordion": {
    title: "Accordion",
    desc: "`accordion` keeps a single item open (v-model stays an array).",
  },
  "collapse.accordion-active": {
    title: "Accordion single value",
    desc: "`v-model:active` binds a single string directly; the array v-model still works (empty string closes all).",
  },
  "collapse.multi": {
    title: "Multiple, borderless, icon",
    desc: "border=false, with a leading icon per item.",
  },
  "sticky.sticky-basic": {
    title: "Sticky",
    desc: "Based on position: sticky, z-index 99; set an opaque background.",
  },
  "sticky.sticky-offset": {
    title: "Top offset",
    desc: "`offset-top` sets the sticky distance from the top in px.",
  },
  "sticky.sticky-event": {
    title: "Sticky state event",
    desc: "The throttled `scroll` event (~200ms) carries `{ scrollTop, isFixed }`; `isFixed` is computed only by an async `uni.createIntersectionObserver` sentinel (1px + relativeToViewport), while `scrollTop` comes from a throttled async selectorQuery poll. Platforms without these APIs keep `isFixed=false` and emit nothing (grade B).",
  },
  "navbar.navbar-basic": {
    title: "Basic usage",
    desc: "title / left-text / right-text, with clickLeft and clickRight events.",
  },
  "navbar.navbar-slots": { title: "Icons", desc: "left-arrow / left-icon / right-icon." },
  "navbar.navbar-border": { title: "Borderless", desc: "border=false removes the bottom divider." },
  "navbar.navbar-fixed": {
    title: "Fixed top",
    desc: "fixed + placeholder; safe-area-inset-top accounts for the status bar (46px + safe area).",
  },
  "tabs.basic": {
    title: "Basic usage",
    desc: "v-model is a string name; lazyRender defaults to true (content renders on first activation).",
  },
  "tabs.disabled": {
    title: "Disabled and dot",
    desc: "Disabled tabs cannot be clicked; `dot` shows a red dot on the title.",
  },
  "tabs.border": {
    title: "Borderless",
    desc: "border=false removes the bottom divider of the tab bar.",
  },
  "tabs.custom": {
    title: "Custom color and sticky",
    desc: "color overrides the primary color; sticky + offset-top pins the tab bar.",
  },
  "tabs.card": {
    title: "Card tabs",
    desc: '`type="card"` renders a segmented card tab bar that also scrolls horizontally when items overflow.',
  },
  "tabs.scroll": {
    title: "Long titles in a scroll-view",
    desc: "The tab bar scrolls horizontally inside a scroll-view, removing the per-screen tab limit. The active tab scrolls into view via `scroll-into-view`; the line indicator is measured asynchronously with `createSelectorQuery` and animated with transform. Where measurement is unavailable it falls back to a static indicator inside the active item (grade B); scroll-into-view alignment may be edge-aligned rather than centered on some platforms; no swipeable gesture.",
  },
  "tabbar.basic": {
    title: "Basic usage (fixed)",
    desc: "v-model controlled; fixed and placeholder default to true and the bottom safe area is enabled.",
  },
  "tabbar.badge": {
    title: "Badge and dot",
    desc: "`badge` shows a number badge, `dot` shows a red dot.",
  },
  "tabbar.non-fixed": {
    title: "Non-fixed",
    desc: "fixed=false keeps the tabbar in the document flow.",
  },
  "config-provider.theme": {
    title: "Theme",
    desc: "theme accepts light / dark / auto; auto follows the host system theme.",
  },
  "config-provider.locale": {
    title: "Locale",
    desc: "Switch the current language at runtime; messages come from the locale packs registered with Locale.use.",
  },
  "config-provider.theme-vars": {
    title: "Theme variables",
    desc: "theme-vars overrides any --kt-* token for the subtree.",
  },
  "loading.type": {
    title: "Loading types",
    desc: "circular (default, reuses the kt-icon ring style) / spinner (12 lines) / dots (Kite extension).",
  },
  "loading.text": {
    title: "Text and layout",
    desc: "Use the text prop or the default slot; vertical stacks the spinner above the text.",
  },
  "loading.color": {
    title: "Size and color",
    desc: "size sets width and height; color overrides the spinner, text-color controls the text separately.",
  },
  "loading.usage": {
    title: "Inline usage",
    desc: "Drop it inside buttons, lists or pages; dark mode follows the --kt-* tokens automatically.",
  },
  "skeleton.basic": {
    title: "Basic usage",
    desc: "title + row=3 makes the last row 60% wide by default; round enables pill corners.",
  },
  "skeleton.avatar": {
    title: "Avatar and rows",
    desc: "avatar + avatar-size + avatar-shape; content gets 8px top padding when an avatar is shown.",
  },
  "skeleton.image": {
    title: "Image placeholder",
    desc: "image shows a 96×96 image placeholder with the built-in icon; image-shape=round uses 24px radius.",
  },
  "skeleton.loading": {
    title: "Loading switch",
    desc: "loading=true shows the skeleton, loading=false renders the default slot; animate can be toggled.",
  },
  "notify.type": {
    title: "Notify types",
    desc: "primary / success / danger (default) / warning; showNotify accepts a string or an options object.",
  },
  "notify.position": {
    title: "Position and duration",
    desc: "position=bottom slides in from the bottom; duration sets auto-close ms, 0 stays open until closeNotify.",
  },
  "notify.custom": {
    title: "Custom color",
    desc: "color sets the text color; background overrides the type background.",
  },
  "notify.component": {
    title: "Component mode and safe area",
    desc: "v-model:show controls visibility; safe-area-inset-top adds top safe-area padding, overlay dims the page.",
  },
  "action-sheet.basic": {
    title: "Basic usage",
    desc: "actions renders the options; close-on-click-action closes after click; select returns action and index.",
  },
  "action-sheet.cancel": {
    title: "Cancel button and description",
    desc: "description appears above the options with a divider; cancel-text shows the cancel button and triggers cancel.",
  },
  "action-sheet.status": {
    title: "Option status",
    desc: "Supports icon, subname, color, disabled and loading; disabled or loading options ignore clicks.",
  },
  "action-sheet.component": {
    title: "Custom content and round",
    desc: "title + default slot customize the panel; round defaults to true and safe-area-inset-bottom adapts the bottom inset.",
  },
  "swipe-cell.basic": {
    title: "Basic usage",
    desc: "Swipe left to reveal the right action button; tapping it emits `click`.",
  },
  "swipe-cell.left": {
    title: "Left and right actions",
    desc: "Provides both the `left` and `right` named slots.",
  },
  "swipe-cell.before-close": {
    title: "before-close interception",
    desc: "When `before-close` returns false the panel is kept open and springs back.",
  },
  "swipe-cell.methods": {
    title: "Control via methods",
    desc: "Call `open('right')` / `close()` through a ref and listen to the open / close events.",
  },
  "swipe-cell.disabled": {
    title: "Disabled",
    desc: "When disabled the cell cannot be swiped and does not emit click.",
  },
  "pull-refresh.basic": {
    title: "Basic usage",
    desc: "v-model controls loading; releasing emits `refresh` and rebounds with the success text.",
  },
  "pull-refresh.scroll-view": {
    title: "Inside a scroll-view",
    desc: "Pass a `scroll-target` selector so the scroll offset can be read inside a scroll-view.",
  },
  "form.basic": {
    title: "Basic usage",
    desc: "v-model two-way binding with label / placeholder / clearable.",
  },
  "form.rules": {
    title: "Form validation",
    desc: "kt-form + rules: required / pattern; a passing submit emits submit, a failing one emits failed.",
  },
  "form.password": {
    title: "Password",
    desc: "type=password with a right-side clear icon.",
  },
  "form.textarea": {
    title: "Textarea and word limit",
    desc: "type=textarea with maxlength=50, show-word-limit word count and autosize auto-height.",
  },
  "form.error": {
    title: "Error state",
    desc: "Controlled error state: the input turns red and shows error-message.",
  },
  "form.extra": {
    title: "Extra slot",
    desc: "The #extra slot appends an action (e.g. send code) at the row end without squeezing the input.",
  },
  "form.input": {
    title: "kt-input",
    desc: "kt-input is a thin kt-field wrapper with no label / validation / error.",
  },
  "business.area": {
    title: "Area picker",
    desc: "Bottom popup with three columns; v-model returns { province, city, district }.",
  },
  "business.contact": {
    title: "Contact card",
    desc: "Editable contact card and an add-contact placeholder; emits edit / click respectively.",
  },
  "business.coupon": {
    title: "Coupon",
    desc: "Money block, condition, description, disabled reason and selected state; disabled coupons do not emit click.",
  },
  "business.address-edit": {
    title: "Address edit",
    desc: "Name / tel / area / detail / postal code / default switch with save and delete events.",
  },
  "business.address-list": {
    title: "Address list",
    desc: "Selectable address items with edit and delete, plus an add button at the bottom.",
  },
};

// English API tables + notes per component.
export const COMPONENT_EN = {
  button: {
    summary: "Buttons trigger actions; supports type, size, plain, round, loading and disabled.",
    events: [
      ["click", "(event) => void", "Emitted on click; disabled or loading buttons do not emit"],
    ],
    slots: [["default", "Button content (takes precedence over the text prop)"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Loading spinner relies on transform animation; restricted platforms fall back to a static ring.",
    },
    diff: [
      { no: 1, text: "No `color` prop in phase 1; use `custom-style` to override the background." },
    ],
    faq: [
      [
        "How do I customize the button color?",
        'Phase 1 has no `color` prop. Pass `custom-style="background-color: ..."` or override `--kt-primary-color` on a container.',
      ],
    ],
  },
  cell: {
    summary:
      "List item and group container with title, label, value, icon, arrow and pressed state.",
    events: [["click", "(event) => void", "kt-cell: emitted when a clickable cell is clicked"]],
    slots: [
      ["default", "kt-cell: value slot on the right (takes precedence over the value prop)"],
      ["title", "kt-cell: title slot"],
      ["default", "kt-cell-group: cells"],
      ["title", "kt-cell-group: group title slot"],
    ],
    methods: [],
    cssVars: [],
    compat: {},
    diff: [],
  },
  form: {
    summary:
      "Form container: provides context, registers fields, and unifies validate / resetValidation / submit / getValues / scrollToField; emits submit / failed.",
    events: [
      [
        "submit",
        "(values: Record<string, string>) => void",
        "Emitted after all fields pass; values only contains named fields",
      ],
      [
        "failed",
        "(payload: { values, errors }) => void",
        "Emitted when validation fails; errors follow registration order",
      ],
    ],
    slots: [["default", "Place kt-field and other children (Form renders no extra container)"]],
    methods: [
      [
        "validate(name?): Promise<{ valid, errors }>",
        "Validate all fields or the one matching name (never rejects)",
      ],
      [
        "resetValidation(name?): void",
        "Clear validation state and errors for the given / all fields",
      ],
      ["submit(): Promise<void>", "Collect values then validate and emit submit / failed"],
      ["getValues(): Record<string, string>", "Current value of every named field"],
      ["scrollToField(name): void", "Scroll to a field (async, no-op where unsupported)"],
      ["getValidationStatus(): Record<string, string>", "Validation status keyed by name"],
    ],
    cssVars: [],
    compat: {
      all: "Async validation promises and scrollToField's selector query / pageScrollTo need per-platform device verification.",
    },
    diff: [
      {
        no: 19,
        text: "validate(name?) returns Promise<{ valid, errors }> and never rejects; name accepts a single string only; no colon / scrollToErrorPosition / submitOnEnter; required is boolean only (asterisk derives from rules.required); scrollToError keeps a fixed 12px top margin.",
      },
    ],
  },
  field: {
    summary:
      "Form input row: native input/textarea with label / required / clear / word limit / error / rules validation; ref exposes validate / resetValidation; #extra slot at the row end.",
    events: [
      ["update:modelValue", "(value: string) => void", "Emitted on input change / clear"],
      ["focus", "(value: string) => void", "Focus (passes the current value)"],
      ["blur", "(value: string) => void", "Blur (passes the current value)"],
      ["clear", "() => void", "Emitted after the clear icon is clicked"],
      ["clickLeftIcon", "(value: string) => void", "Left icon clicked"],
      ["clickRightIcon", "(value: string) => void", "Right icon clicked"],
    ],
    slots: [
      ["label", "Replace the label content"],
      [
        "input",
        "Replace the default input control (14/24 size and error color are the caller's responsibility)",
      ],
      ["left-icon", "Custom left icon area"],
      ["right-icon", "Custom right icon area"],
      ["button", "Button on the right of the input area (8px left padding)"],
      ["extra", "Row-end area after the value column, vertically centered, 8px from it"],
    ],
    methods: [
      [
        "validate(rules?): Promise<string>",
        "Run rules/validator/asyncValidator; returns the error message ('' passes)",
      ],
      ["resetValidation(): void", "Clear validation state and error"],
      [
        "getValidationStatus(): KtFieldValidateStatus",
        "Current status: unvalidated / passed / failed",
      ],
      ["getValue(): string", "Current value"],
    ],
    cssVars: [],
    compat: {
      all: "Native input/textarea keyboard types, placeholder error color and asyncValidator (Promise prop) need per-platform device verification.",
    },
    diff: [
      {
        no: 20,
        text: "rules are pure data: pattern is a string (no flags), message is a string only, trigger is a single enum or 'all', no formatter; custom validation uses separate validator (sync string→string) and asyncValidator (Promise<string>) props returning '' to pass / a non-empty message to fail; disabled/readonly OR with the Form, showErrorMessage ANDs.",
      },
      {
        no: 21,
        text: "modelValue is always a string; autosize is boolean only plus autosizeMinHeight / autosizeMaxHeight; focus/blur emit the current string value instead of a native Event; clearIcon defaults to close (the Kite icon set has no round × yet, close is overridable); no keypress / startValidate / endValidate / clickInput.",
      },
    ],
  },
  input: {
    summary:
      "Thin kt-field wrapper: forwards a subset of input props plus update:modelValue / focus / blur / clear / left-right icon clicks; no label / rules / validation / error.",
    events: [
      ["update:modelValue", "(value: string) => void", "Emitted on input change / clear"],
      ["focus", "(value: string) => void", "Focus"],
      ["blur", "(value: string) => void", "Blur"],
      ["clear", "() => void", "Clear icon clicked"],
      ["clickLeftIcon", "(value: string) => void", "Left icon clicked"],
      ["clickRightIcon", "(value: string) => void", "Right icon clicked"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "Reuses the kt-field native input; keyboard types and the clear icon need per-platform device verification.",
    },
    diff: [
      {
        no: 22,
        text: "Input is a thin kt-field wrapper (no label / rules / validation / error), forwarding only a subset of input props and update:modelValue / focus / blur / clear / left-right icon clicks; it exposes no name / label / rules / error / validator.",
      },
    ],
  },
  icon: {
    summary:
      "Icon font based (30 icons in phase 1), colorable, with loading ring and image fallback.",
    events: [],
    slots: [],
    methods: [],
    cssVars: [],
    compat: {
      "WeChat Mini Program":
        "Icon font loads through uni.loadFontFace(base64 ttf); verify on device, use `src` image as fallback.",
      "HarmonyOS next": "Icon font loading needs device verification.",
    },
    diff: [],
    faq: [
      [
        "The icon renders as a blank square — why?",
        "The icon font may not be loaded on that platform. Call `loadKtIconFont()` early (ConfigProvider does it) or pass `src` to render an image instead.",
      ],
    ],
  },
  popup: {
    summary:
      "Overlay and popup panel with center / bottom / top / left / right positions and enter/leave transitions.",
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show update"],
      ["open", "() => void", "Opening starts"],
      ["opened", "() => void", "Opening animation finished"],
      ["close", "() => void", "Closing starts"],
      ["closed", "() => void", "Closing animation finished"],
      ["clickOverlay", "() => void", "Overlay click (when close-on-click-overlay is true)"],
    ],
    slots: [["default", "Popup content"]],
    methods: [
      ["open()", "Open the popup without changing props.show"],
      ["close()", "Close the popup without changing props.show"],
    ],
    cssVars: [["--kt-popup-radius", "16px", "Radius for bottom / top / left / right popups"]],
    compat: {
      all: "Full-screen fixed layering, transform transitions, overlay click and safe area need device verification.",
    },
    diff: [
      {
        no: 12,
        text: "Popup close icon is fixed to the top-right corner; close-icon-position is not provided (closeable / close-icon follow the standard behavior).",
      },
    ],
  },
  "row-col": {
    summary: "Flex-based 24-column grid with gutter, justify, align, offset and wrapping.",
    events: [],
    slots: [["default", "Grid columns / cell content"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "gutter uses a row negative margin plus column padding; verify negative margins on each platform.",
    },
    diff: [],
  },
  space: {
    summary:
      "Flex container controlling child spacing, with row/column direction, three sizes and alignment.",
    events: [],
    slots: [["default", "Space children"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Based on CSS `gap`: available on the web; App steam mode requires HBuilderX >= 5.33, otherwise spacing is 0 (use Row/Col gutter or margins).",
    },
    diff: [],
  },
  text: {
    summary:
      "Text component with semantic colors, weights, size scale and single/multi-line ellipsis.",
    events: [],
    slots: [["default", "Text content (takes precedence over the text prop)"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Multi-line ellipsis relies on the native text max-lines attribute; platforms where it is unavailable degrade to single-line ellipsis (B level); italic needs device verification.",
    },
    diff: [
      {
        no: 9,
        text: "Supports single-line `ellipsis` and rows>1 multi-line ellipsis via native `max-lines`; unsupported platforms degrade to single-line (B level); `type` is a single value.",
      },
    ],
    faq: [
      [
        "Does `kt-text` support multi-line ellipsis?",
        'Yes. Set `ellipsis` with `rows` (e.g. `:rows="2"`). If a platform/device does not support native `max-lines`, it degrades to single-line ellipsis (B-level difference) and never expands the full text.',
      ],
    ],
  },
  divider: {
    summary: "Divider with content, content position, dashed and vertical variants.",
    events: [],
    slots: [["default", "Divider text (takes precedence over the content prop)"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "dashed uses border-style: dashed and vertical uses a 1px width; verify on each platform.",
    },
    diff: [],
  },
  tag: {
    summary:
      "Tags for marking and classification; supports type, plain, round, large and closeable.",
    events: [
      ["click", "(event) => void", "Emitted on click when clickable is true"],
      ["close", "(event) => void", "Emitted when the close icon is clicked (closeable)"],
    ],
    slots: [["default", "Tag text (takes precedence over the text prop)"]],
    methods: [],
    cssVars: [],
    compat: {},
    diff: [],
  },
  badge: {
    summary: "Badge for numbers, dots or wrapping children with a top-right corner badge.",
    events: [],
    slots: [["default", "Wrapped child element (the badge is positioned at the top-right corner)"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Corner badge uses position: absolute + translate(50%, -50%); verify on each platform.",
    },
    diff: [],
  },
  image: {
    summary:
      "Image component with fit modes, radius/circle, lazy loading and loading/error placeholders.",
    events: [
      ["load", "(event) => void", "Image loaded"],
      ["error", "(event) => void", "Image failed to load"],
      ["click", "(event) => void", "Image clicked"],
    ],
    slots: [["error", "Custom placeholder shown when loading fails"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "fit maps to the uni image mode (none→center, scale-down→aspectFit); @load/@error and lazy-load need device verification.",
    },
    diff: [],
    faq: [
      [
        "Why does a local image not render in the playground?",
        "The H5 playground only serves files under its own static directory; use a network URL or copy the asset into the demo project `static/` folder.",
      ],
    ],
  },
  empty: {
    summary:
      "Empty state with built-in 160×160 light/dark illustrations that follow the theme; image and bottom action slots.",
    events: [],
    slots: [
      [
        "image",
        "Custom illustration (takes precedence over the image prop and the default illustration)",
      ],
      ["default", "Bottom action area (e.g. a button)"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "Default illustration switches static/empty/empty-{light,dark}@3x.png with the resolved ConfigProvider theme; uni_modules static paths need device verification.",
    },
    diff: [],
    faq: [
      [
        "Why does Empty use a custom illustration?",
        "Kite UI ships its own 160×160 illustrations (light/dark) for brand consistency. Pass `image` or the #image slot to replace them.",
      ],
    ],
  },
  collapse: {
    summary:
      "Collapse panels with accordion (array v-model or single-value v-model:active), multiple-open, disabled items and custom title slots.",
    events: [
      ["update:modelValue", "(value: string[]) => void", "kt-collapse: v-model (always an array)"],
      [
        "update:active",
        "(name: string) => void",
        "kt-collapse: accordion single-value v-model:active (empty string closes all)",
      ],
      ["change", "(name: string, active: boolean) => void", "kt-collapse: expand state changed"],
      ["open", "(name: string) => void", "kt-collapse: an item opened"],
      ["close", "(name: string) => void", "kt-collapse: an item closed"],
      ["clickTitle", "(name: string) => void", "kt-collapse-item: title clicked"],
    ],
    slots: [
      ["default", "kt-collapse-item: collapse content"],
      ["title", "kt-collapse-item: title slot"],
      ["value", "kt-collapse-item: value slot on the right"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "No height animation: arrow rotate(180deg) and a 0.2s content fade need device verification; accordion single-value v-model:active coexists with the array v-model (non-empty active wins) and needs no DOM measurement.",
      "Web / H5":
        "P2 addition (#22) accordion single-value v-model:active was not re-accepted with the 87fcdb4 baseline; treated as implemented pending acceptance; other differences as above.",
    },
    diff: [],
    faq: [
      [
        "How do I bind a single value in accordion mode?",
        "Use `v-model:active` (`active` / `update:active`) to bind a single string; the array `v-model` remains supported and stays in sync. The two are never combined into a union type. An empty string closes all items.",
      ],
    ],
  },
  toast: {
    summary:
      "Lightweight toast with text, loading, success, fail and top/center/bottom positions; functional API.",
    events: [],
    slots: [],
    methods: [
      ["showToast(options)", "Show a text toast (auto closes after 2000ms by default)"],
      ["showLoadingToast(options)", "Show a loading toast (does not auto close, blocks clicks)"],
      ["showSuccessToast(options) / showFailToast(options)", "Show a success / fail toast"],
      ["closeToast()", "Close the current toast"],
      [
        "<kt-toast> instance show(options) / close()",
        "Component methods equivalent to the functional API",
      ],
    ],
    cssVars: [],
    compat: {
      all: "Functional API needs <kt-toast></kt-toast> mounted on the current page (there is no global view layer); setTimeout timing in background pages needs device verification.",
    },
    diff: [],
    faq: [
      [
        "Why does `showToast` do nothing?",
        "Mount exactly one `<kt-toast></kt-toast>` on the current page. uni-app X has no app-wide view layer, so there is no implicit global mount point.",
      ],
    ],
  },
  dialog: {
    summary:
      "Modal dialog with component v-model:show, functional showDialog / showConfirmDialog and async beforeClose loading.",
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show update"],
      ["confirm", "(action: 'confirm') => void", "Confirmed"],
      ["cancel", "(action: 'cancel') => void", "Cancelled (cancel button or overlay)"],
      ["open / opened", "() => void", "Opening starts / finishes"],
      ["close / closed", "() => void", "Closing starts / finishes"],
    ],
    slots: [
      ["default", "Dialog body (rendered when message is empty)"],
      ["title", "Title slot"],
    ],
    methods: [
      ["confirm() / cancel()", "Component instance methods, equivalent to clicking confirm/cancel"],
      [
        "showDialog(options) / showConfirmDialog(options)",
        "Functional API returning Promise<'confirm' | 'cancel'>",
      ],
      ["closeDialog(action?)", "Close the dialog from the functional API"],
    ],
    cssVars: [],
    compat: {
      all: "Functional API needs <kt-dialog></kt-dialog> mounted on the current page; beforeClose returning a Promise puts the confirm button into loading; layering and overlay need device verification.",
    },
    diff: [],
    faq: [
      [
        "How do I close the dialog asynchronously?",
        "Pass `beforeClose` to `showConfirmDialog`; return a Promise. The confirm button shows a loading state until it resolves, and `false` keeps the dialog open.",
      ],
    ],
  },
  grid: {
    summary:
      "Grid entries with column count, gutter, borders, pressed state, square mode and icon badges.",
    events: [
      [
        "click",
        "(event) => void",
        "kt-grid-item: emitted when the item is clicked (grid or item clickable)",
      ],
    ],
    slots: [
      ["icon", "kt-grid-item: icon slot"],
      ["default", "kt-grid-item: extra content"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "square uses padding-top: 100% (min-height: 88px fallback, B level); borders are the container frame plus item right/bottom borders. Square cells stay 1:1; at narrow column widths (about 70px) icon + label content can overflow vertically — prefer icon-only or shorten the label.",
    },
    faq: [
      [
        "Why can icon + text overflow in square mode?",
        "Square cells are fixed 1:1; at narrow widths (about 70px) the vertical icon + label content can overflow the cell. Use icon-only items or shorten the label.",
      ],
    ],
    diff: [
      {
        no: 7,
        text: "Grid `square` uses `padding-top: 100%` (`min-height: 88px` fallback); borders are the frame plus item borders; square cells stay 1:1, so icon + text can overflow vertically at narrow widths — prefer icon-only or a shorter label.",
      },
    ],
  },
  sticky: {
    summary:
      "Sticky container based on position: sticky with top offset, z-index and background color, plus an async IntersectionObserver fixed state and a throttled scroll event.",
    events: [
      [
        "scroll",
        "(payload: { scrollTop: number; isFixed: boolean }) => void",
        "Throttled scroll event (~200ms) with { scrollTop, isFixed }",
      ],
    ],
    slots: [["default", "Sticky content"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Depends on position: sticky; platforms without support degrade to normal flow. Any `overflow: hidden/auto/scroll` on the page or an ancestor breaks `position: sticky` (the scroll container must not clip it). isFixed is computed only by an async createIntersectionObserver (1px sentinel + relativeToViewport); scrollTop is read through a ~200ms throttled async selectorQuery.scrollOffset poll; platforms without these APIs keep isFixed=false and emit no scroll (grade B, verify per platform).",
      "Web / H5":
        "P2 addition (#22) isFixed / scroll event was not re-accepted with the 87fcdb4 baseline; treated as implemented pending acceptance; page/ancestor overflow:hidden breaks position:sticky (the scroll container must not clip); other differences as above.",
    },
    diff: [
      {
        no: 6,
        text: "Sticky uses `position: sticky` and degrades to normal flow where unsupported; adds an `isFixed` state and a throttled `scroll` event (isFixed only from async createIntersectionObserver; scrollTop from a ~200ms throttled selectViewport.scrollOffset poll; not emitted where the APIs are unavailable, grade B).",
      },
    ],
    faq: [
      [
        "The sticky container does not stick — why?",
        "The scroll container clips it or the platform lacks `position: sticky`. `position: sticky` only works when every ancestor between it and the scroll container has `overflow: visible`; setting `overflow: hidden/auto/scroll` on the page or any ancestor (uni-app H5's base style gives every `uni-view` `overflow: hidden`) disables it. Keep containers on the scroll path at `overflow: visible`, or use page-level scrolling with a non-clipping container. On platforms without sticky support Kite UI degrades to normal flow; use a fixed NavBar instead.",
      ],
      [
        "What are the cross-platform risks of the isFixed / scroll event?",
        "`isFixed` comes only from the async `uni.createIntersectionObserver` (1px sentinel + `relativeToViewport`); `scrollTop` comes from a ~200ms throttled async `selectorQuery.scrollOffset` poll that is cleaned up on unmount. Platforms without these APIs keep `isFixed=false` and emit no `scroll` (grade B); rely on the visual stickiness rather than the event for critical logic.",
      ],
    ],
  },
  navbar: {
    summary:
      "Top navigation bar, fixed 46px height, left/right text or icons, slots, fixed placeholder and top safe area.",
    events: [
      ["clickLeft", "() => void", "Left area clicked"],
      ["clickRight", "() => void", "Right area clicked"],
    ],
    slots: [
      ["left", "Left slot"],
      ["title", "Title slot"],
      ["right", "Right slot"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "When fixed, the placeholder height is 46px + --kt-safe-area-top (when safe-area-inset-top is true); no dynamic measurement or scroll fade.",
    },
    diff: [
      {
        no: 5,
        text: "NavBar is a fixed 46px height with no dynamic measurement or scroll gradient.",
      },
    ],
  },
  tabs: {
    summary:
      "Tabs with a scroll-view horizontal tab bar, line / card styles, sliding indicator, lazy rendering, disabled/dot, custom color and sticky.",
    events: [
      ["update:modelValue", "(name: string) => void", "v-model switch"],
      ["change", "(name: string) => void", "Tab changed"],
    ],
    slots: [["default", "kt-tab instances; the default slot of kt-tab is the tab content"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "The tab bar scrolls horizontally in a scroll-view (active tab scrolled into view via scroll-into-view) with no per-screen tab limit; the line indicator position is measured asynchronously with createSelectorQuery and animated with transform, falling back to a static indicator inside the active item where measurement is unavailable (grade B); card style highlights segments; no swipeable gesture; scroll-view / scroll-into-view behaviour needs per-platform device verification.",
      "Web / H5":
        "P2 addition (#17) scroll-view horizontal scrolling, card style and sliding indicator were not re-accepted with the 87fcdb4 baseline; treated as implemented pending acceptance; other differences as above.",
    },
    diff: [
      { no: 2, text: "`v-model` is a string name (a number name is not accepted)." },
      {
        no: 3,
        text: "The tab bar is a horizontally scrollable scroll-view (no per-screen tab limit) and supports type=card plus a transform sliding indicator; indicator placement relies on async measurement and falls back to a static indicator where unavailable (grade B); no swipe-threshold centering or swipeable gesture.",
      },
      { no: 11, text: "No swipeable / animated gesture switching in phase 1." },
    ],
    faq: [
      [
        "Can I scroll many tabs horizontally?",
        "Yes. The tab bar scrolls horizontally in a `scroll-view` and the active tab scrolls into view via `scroll-into-view`, so there is no per-screen tab limit. The line indicator is measured asynchronously with `createSelectorQuery` and animated with transform; where measurement is unavailable it falls back to a static indicator inside the active item (grade B); `scroll-into-view` alignment may be edge-aligned rather than centered on some platforms; no swipeable gesture.",
      ],
    ],
  },
  tabbar: {
    summary:
      "Custom bottom tab bar with controlled switching, fixed placement and placeholder, bottom safe area, badges and beforeChange.",
    events: [
      ["update:modelValue", "(name: string) => void", "v-model switch"],
      ["change", "(name: string) => void", "Tab changed (after beforeChange passes)"],
    ],
    slots: [
      ["default", "kt-tabbar: list of kt-tabbar-item"],
      ["icon", "kt-tabbar-item: icon slot"],
      ["default", "kt-tabbar-item: text slot"],
    ],
    methods: [],
    cssVars: [],
    compat: {
      all: "fixed defaults to true with a placeholder (50px + --kt-safe-area-bottom); no route mode (B level); badge positioning needs device verification.",
    },
    diff: [{ no: 4, text: "Tabbar is controlled by `v-model` only; there is no `route` mode." }],
  },
  "config-provider": {
    summary:
      "Global config provider: theme (light/dark/auto), locale, theme variable overrides and z-index base — the single entry for theming and i18n.",
    events: [],
    slots: [["default", "Page content"]],
    methods: [],
    cssVars: [],
    compat: {
      all: "Theme switching relies on system theme events (onAppThemeChange / onHostThemeChange); platforms without support keep explicit light/dark switching only.",
    },
    diff: [],
    faq: [
      [
        "Where should I place ConfigProvider?",
        "Put exactly one `<kt-config-provider>` at the app or page root and wrap all Kite UI components, so theme, locale and z-index stay in sync.",
      ],
    ],
  },
  loading: {
    summary:
      "Loading indicator with circular / spinner / dots, size and color, text and vertical layout, dark mode ready.",
    events: [],
    slots: [
      ["default", "Loading text (takes precedence over the text prop)"],
      ["icon", "Custom loading icon"],
    ],
    methods: [],
    cssVars: [
      ["--kt-loading-text-color", "var(--kt-text-color-2)", "Text color"],
      ["--kt-loading-text-font-size", "var(--kt-font-size-md)", "Text font size"],
      ["--kt-loading-spinner-color", "var(--kt-gray-5)", "Spinner color"],
      ["--kt-loading-spinner-size", "30px", "Spinner size"],
      ["--kt-loading-spinner-duration", "0.8s", "Spinner rotation duration"],
    ],
    compat: {
      all: "CSS rotation/opacity motion and dark mode tokens need per-platform device verification; dots is a Kite extension.",
    },
    diff: [
      {
        no: 12,
        text: "Adds a `dots` type and a `text` prop; `circular` reuses the kt-icon ring style (border rotation, no SVG).",
      },
    ],
    faq: [
      [
        "Why does circular not use an SVG ring?",
        "For consistent rendering across all five platforms, circular reuses the kt-icon spinner border ring (width/height 100%, currentColor border with a transparent top edge) instead of SVG; size and stroke adapt to the size prop.",
      ],
      [
        "Is dots a standard type?",
        "No. dots is a Kite extension added for issue #1; the standard types are circular and spinner.",
      ],
    ],
  },
  skeleton: {
    summary:
      "Skeleton placeholder with title, avatar, image, paragraph rows, round corners and opacity blink; loading reveals real content.",
    events: [],
    slots: [
      ["default", "Real content rendered when loading is false"],
      ["loading", "Replaces the default skeleton when loading is true"],
      ["template", "Replaces the avatar + content skeleton template"],
      ["avatar", "Custom avatar placeholder"],
      ["title", "Custom title placeholder"],
      ["image", "Custom image placeholder"],
      ["row", "Custom paragraph row (scope: index)"],
    ],
    methods: [],
    cssVars: [
      ["--kt-skeleton-duration", "1.2s", "Blink animation duration"],
      ["--kt-skeleton-paragraph-height", "16px", "Title and paragraph row height"],
      [
        "--kt-skeleton-paragraph-background",
        "var(--kt-active-color)",
        "Title and paragraph background",
      ],
      ["--kt-skeleton-paragraph-margin-top", "var(--kt-padding-sm)", "Gap between paragraph rows"],
      ["--kt-skeleton-title-width", "40%", "Default title width"],
      ["--kt-skeleton-avatar-size", "32px", "Default avatar size"],
      ["--kt-skeleton-avatar-background", "var(--kt-active-color)", "Avatar background"],
      ["--kt-skeleton-image-size", "96px", "Default image placeholder size"],
      ["--kt-skeleton-image-radius", "24px", "Radius when image-shape is round"],
    ],
    compat: {
      all: "Opacity animation and plain view styles only, no pseudo-elements or DOM measurement; per-platform rendering details need device verification.",
    },
    diff: [
      {
        no: 13,
        text: "Merges Title/Avatar/Paragraph/Image into one component; `row-width` is a single value; animation is opacity only.",
      },
    ],
    faq: [
      [
        "Why are Title / Avatar / Paragraph / Image merged into one component?",
        "uni-app X does not have a global subcomponent registration mechanism; one kt-skeleton composes title / avatar / image / row / row-width and named slots with less setup. The difference from split subcomponents is documented in API differences #14.",
      ],
      [
        "Can row-width be an array?",
        "Phase 1 supports a single width value (string | number) and defaults the last row to 60%; use the #row slot when rows need different widths.",
      ],
    ],
  },
  notify: {
    summary:
      "Top/bottom notification bar with types, color, background, duration and functional API; mounted with a page host like Toast.",
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show update"],
      ["click", "(event: any) => void", "Notify panel clicked"],
      ["open / opened", "() => void", "Opening starts / finishes"],
      ["close / closed", "() => void", "Closing starts / finishes"],
      ["clickOverlay", "() => void", "Overlay clicked (overlay=true and close-on-click-overlay)"],
    ],
    slots: [["default", "Custom notify content (takes precedence over message)"]],
    methods: [
      [
        "showNotify(options | string)",
        "Show a notify; a string maps to { message }; auto closes after 3000ms by default",
      ],
      ["closeNotify()", "Close the current notify and clear the timer"],
      ["setNotifyDefaultOptions(options)", "Modify the defaults used by showNotify"],
      ["resetNotifyDefaultOptions()", "Reset the defaults used by showNotify"],
      [
        "<kt-notify> instance show(options) / close()",
        "Component methods equivalent to the functional API",
      ],
    ],
    cssVars: [
      ["--kt-notify-text-color", "var(--kt-white)", "Notify text color"],
      ["--kt-notify-padding", "var(--kt-padding-xs) var(--kt-padding-md)", "Notify padding"],
      ["--kt-notify-font-size", "var(--kt-font-size-md)", "Notify font size"],
      ["--kt-notify-line-height", "var(--kt-line-height-md)", "Notify line height"],
      ["--kt-notify-primary-background", "var(--kt-primary-color)", "primary background"],
      ["--kt-notify-success-background", "var(--kt-success-color)", "success background"],
      ["--kt-notify-danger-background", "var(--kt-danger-color)", "danger background"],
      ["--kt-notify-warning-background", "var(--kt-warning-color)", "warning background"],
    ],
    compat: {
      all: "Functional API needs a <kt-notify></kt-notify> host mounted on the current page; safe area, overlay and setTimeout timing need per-platform device verification.",
    },
    diff: [
      {
        no: 14,
        text: "Notify's functional API needs a `<kt-notify></kt-notify>` host on the page; adds `safe-area-inset-top` and an optional `overlay`; no `lock-scroll` / `teleport` / `z-index`.",
      },
    ],
    faq: [
      [
        "Why does showNotify do nothing?",
        "Mount exactly one `<kt-notify></kt-notify>` host on the current page. uni-app X has no app-wide view layer, so there is no implicit global mount point.",
      ],
      [
        "Why does component mode auto close after 3 seconds?",
        'duration defaults to 3000ms (same as the functional default); pass `:duration="0"` in component mode to keep it open, or control v-model:show yourself.',
      ],
    ],
  },
  "action-sheet": {
    summary:
      "Bottom action sheet with option icon/subname/disabled/loading, title/description, cancel button, overlay close and bottom safe area, built on kt-popup.",
    events: [
      ["update:show", "(value: boolean) => void", "v-model:show update"],
      ["select", "(action: KtActionSheetAction, index: number) => void", "Option clicked"],
      ["cancel", "() => void", "Cancel button or close icon clicked"],
      ["open / opened", "() => void", "Opening starts / finishes"],
      ["close / closed", "() => void", "Closing starts / finishes"],
      ["clickOverlay", "() => void", "Overlay clicked (close-on-click-overlay)"],
    ],
    slots: [
      ["default", "Extra panel content after the option list"],
      ["title", "Custom title"],
      ["description", "Custom description"],
      ["action", "Custom option content (scope: action / index)"],
      ["cancel", "Custom cancel button content"],
    ],
    methods: [],
    cssVars: [
      ["--kt-action-sheet-max-height", "80%", "Panel maximum height"],
      ["--kt-action-sheet-header-height", "48px", "Header height"],
      ["--kt-action-sheet-header-font-size", "var(--kt-font-size-lg)", "Header font size"],
      ["--kt-action-sheet-description-color", "var(--kt-text-color-2)", "Description text color"],
      [
        "--kt-action-sheet-description-font-size",
        "var(--kt-font-size-md)",
        "Description font size",
      ],
      [
        "--kt-action-sheet-description-line-height",
        "var(--kt-line-height-md)",
        "Description line height",
      ],
      [
        "--kt-action-sheet-item-background",
        "var(--kt-background-2)",
        "Option and cancel background",
      ],
      ["--kt-action-sheet-item-font-size", "var(--kt-font-size-lg)", "Option font size"],
      ["--kt-action-sheet-item-line-height", "var(--kt-line-height-lg)", "Option line height"],
      ["--kt-action-sheet-item-text-color", "var(--kt-text-color)", "Option text color"],
      [
        "--kt-action-sheet-item-disabled-text-color",
        "var(--kt-text-color-3)",
        "Disabled / loading option text color",
      ],
      ["--kt-action-sheet-item-icon-size", "18px", "Option icon size"],
      [
        "--kt-action-sheet-item-icon-margin-right",
        "var(--kt-padding-xs)",
        "Option icon right margin",
      ],
      ["--kt-action-sheet-subname-color", "var(--kt-text-color-2)", "Option subname color"],
      ["--kt-action-sheet-subname-font-size", "var(--kt-font-size-sm)", "Option subname font size"],
      [
        "--kt-action-sheet-subname-line-height",
        "var(--kt-line-height-sm)",
        "Option subname line height",
      ],
      ["--kt-action-sheet-close-icon-size", "22px", "Close icon size"],
      ["--kt-action-sheet-close-icon-color", "var(--kt-gray-5)", "Close icon color"],
      [
        "--kt-action-sheet-close-icon-padding",
        "0 var(--kt-padding-md)",
        "Close icon horizontal padding",
      ],
      ["--kt-action-sheet-cancel-text-color", "var(--kt-gray-7)", "Cancel button text color"],
      [
        "--kt-action-sheet-cancel-padding-top",
        "var(--kt-padding-xs)",
        "Gap height above the cancel button",
      ],
      [
        "--kt-action-sheet-cancel-padding-color",
        "var(--kt-background)",
        "Gap background above the cancel button",
      ],
      ["--kt-action-sheet-loading-icon-size", "22px", "Loading option icon size"],
    ],
    compat: {
      all: "Reuses kt-popup for fixed layering, transform motion, overlay and bottom safe area; scroll-view 80% max height and pressed states need device verification.",
    },
    diff: [
      {
        no: 15,
        text: "Reuses `<kt-popup>`; no `teleport` / `lock-scroll` / `close-on-popstate` / `before-close` / `z-index`; `close-icon` defaults to `close` (Kite icon set) instead of `cross`.",
      },
    ],
    faq: [
      [
        "Why is there no cancel button?",
        "The cancel button only renders when cancel-text or the #cancel slot is provided; an 8px gap (using --kt-action-sheet-cancel-padding-color) is rendered between options and the cancel button.",
      ],
      [
        "Why is the default close icon close instead of cross?",
        "The Kite icon set names the close glyph close; pass close-icon with any built-in icon name to replace it. See API differences #16.",
      ],
    ],
  },
  "swipe-cell": {
    summary:
      "Swipeable cell with left/right action slots, damped drag and rebound, before-close interception, and open/close methods and events.",
    events: [
      ["open", "(payload: { position, name }) => void", "A side panel opened"],
      ["close", "(payload: { position, name }) => void", "Panel closed (subject to before-close)"],
      [
        "click",
        "(payload: { position, name, event }) => void",
        "Left/right action or cell body clicked",
      ],
    ],
    slots: [
      ["default", "Cell content"],
      ["left", "Left action panel"],
      ["right", "Right action panel"],
    ],
    methods: [
      ["open(position?)", "Open the given side (default right)"],
      ["close()", "Close the current panel (subject to before-close)"],
    ],
    cssVars: [],
    compat: {
      all: "The gesture uses the @touchmove delta to lock direction; vertical gestures are left to page scrolling. Action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery.",
      "HarmonyOS next":
        "Touch coordinates use clientX/clientY with the same direction lock; pass left-width / right-width explicitly when async measurement is unavailable.",
      "WeChat Mini Program":
        "Cannot stop scroll chaining, so a locked horizontal drag may slightly nudge the page (grade B).",
    },
    diff: [
      {
        no: 17,
        text: "SwipeCell avoids synchronous DOM measurement: action widths use left-width / right-width when provided, otherwise measured asynchronously with createSelectorQuery; vertical scrolling is left to direction locking",
      },
    ],
  },
  "pull-refresh": {
    summary:
      "Pull-to-refresh container; v-model controls loading, with pulling/loosing/loading/success text, pull displacement and rebound, and refresh / success events.",
    events: [
      ["update:modelValue", "(value: boolean) => void", "v-model loading state update"],
      ["refresh", "() => void", "Released past the threshold, refresh starts"],
      ["success", "() => void", "Success animation finished"],
    ],
    slots: [
      ["default", "Pull-to-refresh content"],
      ["head", "Custom head content"],
    ],
    methods: [["refresh()", "Programmatically trigger a refresh"]],
    cssVars: [
      ["--kt-pull-refresh-head-font-size", "var(--kt-font-size-sm)", "Head text font size"],
      ["--kt-pull-refresh-head-text-color", "var(--kt-gray-6)", "Head text color"],
    ],
    compat: {
      all: "Page scroll uses selectViewport().scrollOffset to check the top position asynchronously; inside a scroll-view pass scroll-target. Platforms that cannot report the scroll offset degrade to always allowing a pull from the top (grade B).",
      "WeChat Mini Program":
        "Page scroll offset is hard to read on mini programs; use a scroll-view + scroll-target to detect the top accurately (grade B).",
    },
    diff: [
      {
        no: 18,
        text: "PullRefresh reads the scroll offset asynchronously via selectViewport / scrollOffset (page or scroll-view); platforms that cannot report it degrade to always allowing a pull from the top",
      },
    ],
  },
  area: {
    summary:
      "Three-level province/city/district picker: bottom popup with three scrolling columns, bundled common region data, replaceable via area-list.",
    events: [
      ["update:modelValue", "(value: KtAreaValue) => void", "Updates the selection after confirm"],
      ["update:show", "(value: boolean) => void", "v-model:show update"],
      [
        "confirm",
        "(value: KtAreaValue) => void",
        "Confirm tapped; returns { province, city, district }",
      ],
      ["cancel", "() => void", "Cancel tapped or overlay closed"],
      ["open / opened", "() => void", "Open starts / ends"],
      ["close / closed", "() => void", "Close starts / ends"],
      ["clickOverlay", "() => void", "Overlay tapped (when close-on-click-overlay is true)"],
    ],
    slots: [],
    methods: [
      ["open()", "Request open (emits update:show)"],
      ["close()", "Request close (emits update:show)"],
    ],
    cssVars: [],
    compat: {
      "WeChat Mini Program":
        "Three nested scroll-view columns; inertia scrolling needs device verification.",
    },
    diff: [],
  },
  "contact-card": {
    summary:
      "Contact info card: name / tel / note with edit affordance, plus an add-contact placeholder card.",
    events: [
      ["click", "(event) => void", "Card tapped (both add and editable cards)"],
      ["edit", "(event) => void", "Tapped in editable mode (card or edit icon)"],
    ],
    slots: [
      ["default", "Add-card label (takes precedence over the built-in text)"],
      ["info", "Note line content (takes precedence over the info prop)"],
    ],
    methods: [],
    cssVars: [],
    compat: {},
    diff: [],
  },
  coupon: {
    summary:
      "Coupon card: money block on the left, info on the right, supporting condition, disabled reason and list selection state.",
    events: [["click", "(event) => void", "Tapped when usable; disabled coupons do not emit"]],
    slots: [
      ["description", "Description line content (takes precedence over the description prop)"],
    ],
    methods: [],
    cssVars: [],
    compat: {},
    diff: [],
  },
  "address-edit": {
    summary:
      "Address edit form: name / tel / area / detail / postal code / default switch, composed from kt-field, kt-cell and kt-area.",
    events: [
      [
        "update:modelValue",
        "(value: KtAddressInfo) => void",
        "Updates the full form value on any field change",
      ],
      [
        "change",
        "(value: KtAddressInfo) => void",
        "Field change notification (same payload as update:modelValue)",
      ],
      ["save", "(value: KtAddressInfo) => void", "Save tapped"],
      ["remove", "(value: KtAddressInfo) => void", "Delete tapped (when show-delete is true)"],
    ],
    slots: [],
    methods: [
      ["save()", "Trigger save (same as tapping the save button)"],
      ["remove()", "Trigger remove (same as tapping the delete button)"],
    ],
    cssVars: [],
    compat: {
      "WeChat Mini Program":
        "Nested kt-area popup layering inside the form area needs device verification.",
    },
    diff: [],
  },
  "address-list": {
    summary:
      "Address list: shows name / tel / area / detail per item with select, edit, delete and a bottom add button.",
    events: [
      [
        "select",
        "(item: KtAddressInfo, index: number) => void",
        "Item tapped (when selectable is true)",
      ],
      ["edit", "(item: KtAddressInfo, index: number) => void", "Edit icon tapped"],
      [
        "del",
        "(item: KtAddressInfo, index: number) => void",
        "Delete icon tapped (when show-delete is true)",
      ],
      ["add", "() => void", "Bottom add button tapped"],
    ],
    slots: [],
    methods: [],
    cssVars: [],
    compat: {},
    diff: [],
  },
};
