# 本地模型与训练

[使用指南](GUIDE.md) · [返回首页](../README.md)

**接 API 可跳过本页。** R5.6 运行包内置 R5.5 六组增量权重。已经装过 Qwen3.5-9B R5 基座可继续使用。

## 安装本地模型

1. 将下方 25 个分卷和 [Merge-HALO-Model.cmd](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/Merge-HALO-Model.cmd) 下载到同一空目录，保留文件名。分卷合计约 6.63 GB，合并和安装还需预留完整 ZIP 与解压空间。
2. 用 [SHA256SUMS.txt](../SHA256SUMS.txt) 核对合并工具后运行。它会检查各卷并生成完整 ZIP。也可对照 [PARTS-SHA256.txt](../PARTS-SHA256.txt) 检查分卷。
3. 在「设置 → 模型与 API → 本地模型」导入完整的 `HALO-Model-Qwen3.5-9B-R5.zip`，不要选择单独的 .001。完成后点「测试本机推理」。

[001](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.001)　[002](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.002)　[003](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.003)　[004](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.004)　[005](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.005)  
[006](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.006)　[007](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.007)　[008](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.008)　[009](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.009)　[010](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.010)  
[011](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.011)　[012](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.012)　[013](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.013)　[014](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.014)　[015](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.015)  
[016](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.016)　[017](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.017)　[018](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.018)　[019](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.019)　[020](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.020)  
[021](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.021)　[022](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.022)　[023](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.023)　[024](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.024)　[025](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Model-Qwen3.5-9B-R5.zip.025)  

[单独下载六组权重 · 约 101 MB](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Weights-Qwen3.5-9B-R5.5.zip) 仅供单独保存和核对，正常运行无需另下。

## 训练了什么

R5.6 更新应用功能，沿用原有模型。早期指令训练共整理 9,049 条样本，其中 8,505 条用于训练，544 条用于校准。

| 方向 | 样本数 | 举例 |
| --- | ---: | --- |
| 按证据反馈 | 3,831 | 没有收到执行回执时明确未核实 |
| 多轮跟进 | 1,760 | 第二句补充时间或目标 |
| 工具调用 | 1,643 | 区分只读和写入 |
| 指令理解 | 1,331 | 区分搜索、播放、暂停和否定 |
| 基础能力对照 | 484 | 计算、格式和短答 |

R5.5 的六组权重覆盖通用、证据、文件、阅读、摘录和台账任务。此前在合成独立题集上的记录如下。

| 测试题组 | Qwen 原版 | R5.5 |
| --- | ---: | ---: |
| 文件与识别记录 | 135 / 216 | 164 / 216 |
| 界面控件描述 | 41 / 72 | 52 / 72 |
| 合计 | 176 / 288 | 216 / 288 |

仍有 34 次在证据不足时做出了选择，其中控件题从 8 次增至 10 次。结果只反映这组题，不代表真实操作成功率，也不适用于外接 API。详细训练与许可见运行包中的《R5.5-模型说明.md》。
