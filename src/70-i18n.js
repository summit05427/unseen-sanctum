// 中英双语：默认简体中文，?lang=en 或 #lang=en 切换。
// 本作主体无台词、无字幕，双语只作用于文档标题、无障碍标签和降级提示等可读文本。
const I18N = {
  DEFAULT: 'zh-CN',
  LANG: {
    'zh-CN': {
      title: '闭目圣所',
      desc: '一座只在你移开视线或闭上双眼时才发生变化的哥特式圣所，全部形态、材质与声音由代码实时生成。',
      enter: '点击睁开双眼，进入圣所',
      gaze: '移动鼠标控制视线',
      blink: '点击或按空格键眨眼',
      paused: '点击继续观看',
      unsupported: '此场景需要支持 WebGL2 与浮点渲染目标的桌面浏览器。',
    },
    en: {
      title: 'The Unseen Sanctum',
      desc: 'A gothic sanctum that only changes while you look away or blink. Every form, material and sound is generated in code.',
      enter: 'Click to open your eyes and enter',
      gaze: 'Move the mouse to look around',
      blink: 'Click or press Space to blink',
      paused: 'Click to keep watching',
      unsupported: 'This scene needs a desktop browser with WebGL2 and float render targets.',
    },
  },
  lang: 'zh-CN',
  t(key) {
    const d = this.LANG[this.lang] || this.LANG[this.DEFAULT];
    return d[key] !== undefined ? d[key] : (this.LANG[this.DEFAULT][key] || '');
  },
  // 支持 lang=en / lang=zh / lang=zh-CN，查询串与 hash 均可
  detect() {
    const want = String(new URLSearchParams(location.search).get('lang') || HASH.lang || '').toLowerCase();
    if (want.indexOf('en') === 0) return 'en';
    if (want.indexOf('zh') === 0) return 'zh-CN';
    return this.DEFAULT;
  },
  // 把当前语言的文本写回 DOM：data-i18n → 文本，data-i18n-aria → aria-label
  apply(lang) {
    this.lang = lang || this.lang;
    document.documentElement.lang = this.lang;
    for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = this.t(el.dataset.i18n);
    for (const el of document.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', this.t(el.dataset.i18nAria));
    const meta = document.getElementById('metaDesc');
    if (meta) meta.setAttribute('content', this.t('desc'));
    document.title = this.t('title');
  },
};
I18N.apply(I18N.detect());
