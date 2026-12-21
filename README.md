# 致我的男孩 · 圣诞礼物 🎄

> 十二扇圣诞小门、一棵会发光的树，和一封只写给你的信。

一个手机上打开就能玩的圣诞节主题小礼物：复古圣诞贺卡 × 冬日水晶球风格，纯前端 PWA，可安装到主屏幕、可离线打开。

**线上链接（手机直接打开）：** <https://leejiayi1025.github.io/merry-christmas/>

---

## 怎么玩

1. 打开链接，点 **「拆开礼物」**——礼盒开盖，彩带炸开，八音盒版《Jingle Bells》响起（右上角可静音）。
2. 首页摇一摇水晶球会下雪；点 **「圣诞小门」**，12 扇门一开始就全部能拆，顺序随你。
3. 门后藏着 6 张兑换券、2 句情话、2 段回忆、2 个小任务：
   - **兑换券**会自动收进「兑换券」夹，可以点「兑现」盖章（带日期），也可以撤回；
   - **回忆**和「回忆」页的四张拍立得卡片对应；
   - **小任务**可以打勾完成。
4. 每拆一扇门，首页圣诞树就会亮起一颗星。12 颗全亮 → 星星点亮 → 庆祝页 → 解锁最后一封信（拆信封 → 展开信纸）。
5. 都是本地状态：拆到哪、兑现了哪张券、完成了哪个任务，只记在你自己的浏览器里，下次打开继续。

## 怎么打开

| 场景 | 做法 |
| --- | --- |
| 发给男朋友（推荐） | 直接发线上链接 <https://leejiayi1025.github.io/merry-christmas/>。微信里如果打开不顺畅，点右上角「…」→ 在浏览器打开；iPhone Safari 可「添加到主屏幕」当 App 用，安卓 Chrome 可「安装应用」。 |
| 在本机预览 | 双击项目文件夹里的 **`启动礼物.cmd`**，会自动打开 `http://localhost:1225`（需要电脑装了 Node.js）。 |
| 手机连同一个 Wi-Fi 打开本机版 | 双击 `启动礼物.cmd` 后，窗口里会显示 `http://192.168.x.x:1225`，在手机浏览器输入这个地址即可。 |

> 小提示：微信内置浏览器对自动播放声音和 PWA 支持有限，第一次点「拆开礼物」本身就是解锁声音的手势；想体验最完整，用系统浏览器打开。

## 把它变成你们的专属

App 右上角齿轮 → **「把礼物变成你们的专属」**，可以改：

- **01** 给他的称呼、你的署名（出现在首页问候、信的开头与落款、浏览器标题）
- **02** 最后一封信的正文（最多 1000 字，空行分段）
- **03** 四张回忆卡片的合照（自动裁成 4:3 并压缩）和说明文字
- **FOR PREVIEW** 重看开场动画 / 直接解锁全部内容（方便送礼前自己检查），以及一键恢复默认

在 App 里点「保存」后，改动只存在**当前浏览器**。要让男朋友打开链接也看到专属版，需要把它「烤」进线上版本：

1. 在设置页点 **「导出 personal.json」**（文件会下载到这台设备的「下载」文件夹）。
2. 在电脑上对项目文件夹双击 **`更新线上礼物.cmd`**（也可以手动：`npm run personalize -- 文件路径`，再 `npm run deploy`）。
3. 等一两分钟，线上链接就会换成你们的名字、信和合照。

其他命令：

```bash
npm run personalize -- 某个文件.json   # 指定 personal.json 路径
npm run personalize -- --auto          # 自动在项目文件夹 / 下载文件夹里找最新的 personal.json
npm run personalize -- --reset         # 恢复默认通用内容（插画版），再 npm run deploy 才会更新线上
```

> **隐私提醒：** 线上版是一个公开网页，任何拿到链接的人都能打开；一旦把合照发布上去，照片也会随网页公开。不发布照片时，线上版只使用四幅原创插画，不会上传任何东西。想撤下内容：运行 `--reset` 重新发布，或直接删除 GitHub 仓库。

## 开发与发布

```bash
npm install          # 安装依赖
npm run dev          # 本地开发（http://localhost:5173）
npm run build        # 构建本机版到 dist/（资源根路径 /）
npm run preview      # 预览本机构建（vite preview：http://localhost:4173，端口被占用时会自动换一个）
npm start            # 零依赖静态服务器预览 dist（= node serve.mjs --open，默认 http://localhost:1225）
npm run build:pages  # 构建 GitHub Pages 版（资源前缀 /merry-christmas/）
npm run deploy       # 一键构建并发布到 GitHub Pages（需要 git + gh 已登录）
```

- 线上托管在 GitHub 仓库 `Leejiayi1025/merry-christmas` 的 `gh-pages` 分支（仓库 Pages 设置为 gh-pages 分支根目录）。`npm run deploy` 会把 `dist/` 推到 `gh-pages` 并自动检查/开启 Pages。
- 想换成别的仓库名：需要同时改 `scripts/deploy-pages.mjs` 里的 `REPO` 和 `package.json` 里 `build:pages` 的 `--base`。
- 自动化回归测试（需要本机装有 Chrome，先 `npm run preview`）：

```bash
npm run qa:flow        # 完整流程：12 扇门 → 庆祝 → 信 → 券 → 回忆 → 上传照片 → 刷新持久化
npm run qa:edge        # 边界：锁定的信、重看开场、解锁全部、Esc 关闭与焦点恢复、静音等
npm run qa:responsive  # 320×568 / 430×932 / 1440×900 无横向溢出
npm run qa:home        # 首页截图
```

截图输出在 `.qa/`（已 gitignore）。

## 项目结构

```
src/
  App.tsx                 全局状态、弹层编排、localStorage 持久化
  data/content.ts         12 扇门、6 张券、4 段回忆、每日情话、默认信与默认定制
  data/personal.json      专属定制覆盖（默认 null；由 npm run personalize 生成）
  lib/storage.ts          读取/清洗本地状态（键 our-christmas-gift-v1）
  lib/music.ts            Web Audio 合成八音盒《Jingle Bells》与交互音效
  lib/utils.ts            倒计时、日期、照片压缩、彩带事件总线等
  components/             开场礼盒、水晶球、礼物弹层、信封与信纸、券、回忆插画、设置、庆祝、雪花/彩带…
  pages/                  首页、圣诞小门、兑换券、回忆
  styles/                 全部手写样式（无 UI 框架）
public/                   图标与（可选）personal/ 专属合照
scripts/                  图标生成、字体清理、personalize、deploy-pages、QA 脚本
serve.mjs                 零依赖静态服务器
启动礼物.cmd              双击启动本机预览
更新线上礼物.cmd          双击：应用 personal.json + 重新发布线上
```

## 设计与技术说明

- **视觉**：深松绿夜色 `#0b241e` + 奶油纸 + 浆果红 + 烫金；Noto Serif SC（思源宋体子集）/ DM Serif Display / Manrope，字体随站点打包，无外部字体请求。
- **动画**：Canvas 飘雪、开场礼盒开盖 + 彩带、可点击摇晃的水晶球、开门印章弹入、圣诞树点灯呼吸与闪烁、兑现盖章、信封拆开与信纸展开、庆祝页等；尊重 `prefers-reduced-motion`。
- **声音**：全部由 Web Audio API 实时合成，旋律为公版《Jingle Bells》，没有外部音频文件。
- **离线与安装**：`vite-plugin-pwa` 生成 Service Worker（预缓存页面、字体与专属照片；自动更新）和 Web App Manifest，支持添加到主屏幕。
- **无后端、无账号、无统计**：所有交互进度与 App 内定制只存在各自浏览器的 `localStorage`，不会上传服务器。
