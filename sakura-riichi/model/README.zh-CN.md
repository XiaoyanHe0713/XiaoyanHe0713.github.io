# 在浏览器中运行 Mortal-S42

三位对手和教练都使用 [haor/Mortal-S42](https://huggingface.co/haor/Mortal-S42) 的 S42.8k 权重。该模型采用 [Mortal v4](https://github.com/Equim-chan/Mortal) 架构，约有 1,084 万个参数。它主要针对四人半庄训练，短场末局的顺位判断可能不同。模型作者的两组社区对战评测置信区间均跨过零，现有数据不足以认定它在所有公开模型中最强。

## 推理与缓存

`coach.js` 在 Web Worker 里维护四个独立的座位视角，检查对手手牌和摸牌是否已遮蔽。每次决策由 `mortal.wasm` 编码 1,012 × 34 个特征，再由 ONNX Runtime Web 根据游戏引擎的合法动作集合在本机计算评分。立直和声明后的舍牌分两次计算，同时有多种可杠牌时另做一次选牌推理。相同牌的多个普通副本共享 Q 值，吃碰时同一组合中是否使用赤五也共享 Q 值。同一决策内可比较 Q 值高低，不能用它估算胜率或得点。

首次使用时下载约 43.7 MB 的模型、3.8 MB 的压缩推理运行库和 1.1 MB 的编码器。模型支持分段缓存，刷新后会复用已完成的分段。完整模型通过 SHA-256 校验后才用于推理。下次使用时重新校验，缓存不可用时直接下载。请通过 HTTPS 或 localhost 打开网站，确保浏览器可使用 Web Crypto。浏览器需要支持 WebAssembly SIMD 和模块化 Web Worker。

## 源码、构建与授权

- `model.onnx` 来自 [xzhe121/Mortal-S42-onnx](https://huggingface.co/xzhe121/Mortal-S42-onnx)。训练权重版本为 `524981f21a929e3c3b269f65af79b84163bd02ca`。模型卡和原始声明保留在 `README.md`、`NOTICE` 和 `model-identity.json`。权重按 Apache-2.0 提供，见 `LICENSE`。
- `mortal-source.zip` 含 [Mortal 的上游源码](https://github.com/Equim-chan/Mortal/tree/0cff2b52982be5b1163aa9a62fb01f03ce91e0d2)。`encoder-source.zip` 含用于生成浏览器编码器的改编版 Rust 源码、查表数据、依赖锁文件、修改说明和构建命令。Rust 依赖的许可与署名见 `native-notices.zip`。Mortal 源码、浏览器编码器和 `coach.js` 按 AGPL-3.0-or-later 提供，许可见 `LICENSE.AGPL`。
- `ort.wasm.bundle.min.mjs` 和 `ort-wasm-simd-threaded.wasm` 来自微软 [onnxruntime-web 1.31.1](https://www.npmjs.com/package/onnxruntime-web/v/1.31.1) 的 `dist` 目录，保留原文件。另附原运行库的 gzip 压缩版 `ort-packed.bin`，可用 Python 的 gzip.compress(data, compresslevel=9, mtime=0) 从 WASM 生成。浏览器会无损解压，缺少解压能力时改用 14.8 MB 的原文件。许可和第三方说明见 `ORT-LICENSE.txt`、`ORT-ThirdPartyNotices.txt`。
- 当前编码器的 SHA-256 为 `05e0e0387278021baed82d384b6edc7eab4efced417cbde2fd7425c46f209f83`。模型权重校验值见同目录的 `README.md`。
