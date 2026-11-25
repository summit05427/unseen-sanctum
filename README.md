# 闭目圣所 · The Unseen Sanctum

一座哥特式圣所，只在你移开视线或闭上双眼的瞬间发生变化。

![第四阶段正面视图：封印之门裂开，光从缝隙里渗出](progress/05-front-stage4.png)

## 作品说明

第一人称、原地不动的凝视体验。你站在中庭里，只能转头与眨眼：被注视时场景绝对静止；当某件东西离开视野超过半秒，或你的眼皮完全合上，它才会悄悄推进一步。整个过程没有一句台词、一个字幕，故事只靠形体的位移、光的倾泻和声音的暗示来讲。

作品里没有 3D 模型、图片或音频文件。所有形体、材质、彩窗、烛火与音景都在浏览器中当场生成：three.js 只作为 WebGL 的外壳，延迟渲染管线、阴影、体积光、后处理与合成音频全部手写。

## 会变化的东西

- **六尊兜帽石像**：从祈祷转为低头注视地窖，离台、下阶、逼近，最后齐齐转身向敞开的门伸出手
- **祭坛下的封印之门**：七级张开，缝隙透光，锁链绷紧直至崩裂，石印坠地
- **通往地窖的台阶**：逐级加深，门随之沉入地下
- **烛火**：火苗向地窖口倾倒，西端先行熄灭
- **彩窗**：图样轮换，玫瑰窗中央的眼睛逐级睁开
- **终局**：火光尽灭，石像消失；闭眼八秒后，一切重新开始

## 操作

- 点击画面中央的眼睛（或按空格 / 回车）开始
- 移动鼠标控制视线；点击或按空格眨眼，按住则保持闭眼
- Esc 释放鼠标锁定即暂停；方向键与触屏拖拽同样可用
- 13–20 秒不眨眼，视线会发虚并自动闭眼

## 语言

默认简体中文。需要英文时在地址后追加 `?lang=en` 或 `#lang=en`，例如
`index.html?lang=en`。作品本身无台词与字幕，双语只作用于页面标题、无障碍标签与降级提示。

## 技术要点

| 模块 | 说明 |
| --- | --- |
| 程序化材质 | 琢石、石作、地砖、橡木、灰泥五套材质在启动时由 GPU 烘焙成可平铺的 albedo/height 与 normal/roughness/cavity 贴图 |
| 彩窗生成 | 铅条马赛克与圆形徽章全部由着色器绘制，输出 3 个图集：8 种尖窗、5 种半圆殿窗、4 帧玫瑰窗“眼” |
| 雕像 | SDF 雕出兜帽守卫的四种姿态，再用 surface nets 转成三角网格 |
| 延迟渲染 | G-Buffer → GTAO → 光照（月光穿彩窗的彩色 cookie、地窖透视阴影、5 组烛光的 PCSS）→ 体积尘雾 → TAA → 火焰与尘埃 → Bloom → 调色与“眼睑” |
| 时间重投影 | 观众只转不移，历史帧可用单应变换精确重投影；每次眨眼清空历史，画面重新收敛 |
| 音景 | 全部用 Web Audio 合成：石砌拱顶混响、房间底噪、风、烛芯爆响、地窖里的呼吸与心跳 |

## 目录

```
src/            源码，按文件名数字前缀顺序拼接
  00-core.js      数学、几何工具、全屏 pass、共享 GLSL
  10-bake.js      程序化材质烘焙
  11-glass.js     彩窗图集烘焙
  20-sdf.js       雕像 SDF 与网格化
  30-build.js     教堂几何与尺寸常量
  40-materials.js G-Buffer 材质库与场景注册表
  41-shadows.js   月光 / 地窖 / 烛光阴影
  42-lights.js    灯光装配与闪烁
  43-pipeline.js  延迟渲染管线与后处理
  46-fx.js        火焰与尘埃
  50-audio.js     程序化音景
  60-director.js  可动部件与“看不见才变化”的规则
  70-i18n.js      中英双语文案
  90-main.js      启动、眼睛状态机、输入、自适应分辨率
  shell.html      HTML 外壳
tools/          构建与无头截图/探针脚本
progress/       开发过程截图
index.html      构建产物（单文件，可直接双击打开）
```

`tools/` 不参与运行时；`index.html` 由 `src/` 生成，请勿直接手改。

## 运行

直接用桌面浏览器（Chrome / Edge 等）打开 `index.html` 即可，无需服务器、无需联网。需要浏览器支持 WebGL2 与浮点渲染目标；不支持时会显示一个划掉的眼睛与提示文字。

## 构建

修改 `src/` 后重新生成 `index.html`：

```bash
cd tools
npm install
node build.mjs
```

脚本会把 three.js 压缩包与按文件名排序拼接的 `src/*.js` 注入 `shell.html`，输出单文件 `index.html`。

## 辅助脚本

```bash
node tools/shot.mjs shots/a.png stage=3 w=960 h=540   # 无头截图（软件渲染）
node tools/live.mjs                                   # 真实交互链路截图
node tools/probe.mjs "Dir.els.map(e => e.s)"          # 在页面内求值
```

上述脚本依赖 `playwright-core` 与一个 Chromium 可执行文件。

## 许可

代码以 [MIT 许可](LICENSE) 发布。`index.html` 内嵌 three.js r187（MIT），其许可全文见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；单独分发 `index.html` 时请一并附带该声明。

---

## English summary

A first-person gothic sanctum that only changes while you are not looking. Turn away or blink, and the statues step down from their pedestals and close in, the sealed door below the altar cracks open, the stair grows a step deeper, and the candles lean toward the crypt. Nothing is said or written; the story is told by displacement, light and sound.

Everything is generated in code — no models, images or audio files. three.js is used only as a WebGL shell; the deferred pipeline, shadows, volumetric dust, post-processing and the synthesized soundscape are all hand-written.

**Run:** open `index.html` in a desktop browser with WebGL2. Click the eye to begin; move the mouse to look, click or press Space to blink, Esc to pause. Arrow keys and touch also work.

**Language:** Simplified Chinese by default; append `?lang=en` (or `#lang=en`) for English metadata and accessibility labels.

**Build:** `cd tools && npm install && node build.mjs`.

**License:** MIT for the code; three.js r187 (MIT) is bundled — see `THIRD_PARTY_NOTICES.md`.
