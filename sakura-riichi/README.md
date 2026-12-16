# 樱雀道场

[打开牌桌](https://xiaoyanhe0713.github.io/sakura-riichi/) · [模型说明](model/README.zh-CN.md) · [规则引擎](engine/README.md)

一个人对战三位 AI 的日式立直麻将练习网站。使用当前版本的 Chrome、Edge 或 Safari 打开链接即可。首次打开会下载约 51 MB 的模型、引擎和界面资源，建议使用 Wi-Fi。较早的浏览器需要约 62 MB。浏览器允许缓存时，下次会复用这些资源。旧版浏览器需要支持 WebAssembly SIMD 和模块化 Web Worker 才能运行。

## 练习方法

- 第一次打开时从东一局第七巡接手。前六巡由四个座位的 AI 实际打出。点「新对局」可从随机发牌开始，选择单局、东风战或半庄战。
- 手机默认点一次选牌，再点一次打出。摸到的牌在最右侧。遇到可吃、碰、杠或和牌的机会，按牌桌上的操作按钮选择。立直需先宣言，再选择舍牌。
- 查看「实时提示」和「详细分析」，比较向听、进张、听牌与现物。熟悉后关闭提示，独立做决定。有疑问时可以只揭示本巡建议。
- 每局结束查看点数、役种、终局手牌和完整行牌记录。点「逐巡复盘」还原每个决策时的可见信息。「分歧重练」从历史选择里挑出最多五题，遮住答案再练一次。
- 「AI 偏好」是同一决策内的动作评分经 Softmax 转换的相对比例，温度为 1。它不表示和牌概率。有效牌数量是未见张数的上限。中文讲解根据可见牌形与规则生成，模型输出的是动作评分。

## 在哪里运行

所有对局与推理在浏览器的独立工作线程里完成。每个座位都有自己的牌局视角。规则采用 RiichiEnv 0.4.12 天凤四人赤牌预设。Mortal-S42 主要针对四人半庄训练，在单局和短场末局的取舍可能与实际目标有偏差。

进度和复盘保存在当前设备、当前浏览器的网站数据里。刷新会按已执行的动作还原对局。设备间不会自动同步，清除网站数据会移除进度与牌谱。局后可用「导出牌谱」保存 JSON。无痕窗口、存储空间不足或系统回收缓存会影响保留时间。

## 源码与维护

本目录是完整静态站点，使用相对路径，发布时需保留目录结构。调试时可在本目录运行 `python -m http.server 8000 --bind 127.0.0.1`，从 http://127.0.0.1:8000/ 打开。直接双击 HTML 文件无法启动模型。网站资源更新后应同时更新 `sw.js` 中的缓存版本和文件清单。

- `duel-worker.js` 和 `session.js` 负责对局、断点恢复与提示。规则引擎及编码器的可重建源码和构建方式分别见 [engine](engine/README.md) 与 [model](model/README.zh-CN.md)。
- 应用代码按 [GNU AGPL 3.0 或更新版本](model/LICENSE.AGPL) 提供。上游 [Mortal](https://github.com/Equim-chan/Mortal) 与浏览器编码器源码随附。模型来自 [haor/Mortal-S42](https://huggingface.co/haor/Mortal-S42) 的[公开 ONNX 版](https://huggingface.co/xzhe121/Mortal-S42-onnx)，权重按 [Apache 2.0](model/LICENSE) 提供。ONNX Runtime Web 与 RiichiEnv 保留各自授权声明。
- 使用 [FluffyStuff 的 CC0 牌面](https://github.com/FluffyStuff/riichi-mahjong-tiles)和 [Ma Shan Zheng 字体子集](art/OFL.txt)。场景、教练及牌手插画由 ImageGen 生成。

