# HALO Community · R5.8

Windows 中文桌面助手。按项目整理对话和资料，查表、做文档，也能指给你看下一步点哪里。

**[下载 Windows x64 轻量版 · 378 MB](https://github.com/kevin69316/HALO/releases/download/v0.14.0-R5.4/HALO-Windows-x64-Lite-0.14.0-R5.8.zip)**　｜　[使用指南](docs/GUIDE.md)　｜　[互动主页](https://kevin69316.github.io/HALO/)　｜　[宣传片](https://kevin69316.github.io/HALO/#film)　｜　[校验值](SHA256SUMS.txt)

用自己的 API，只下载上面的 ZIP。想离线推理，再看[本地模型安装](docs/MODEL.md)。已有 R5 模型可以直接用。

## R5.8 可以直接这样说

按 `Ctrl + Alt + J` 打开桌面协作，选「整个桌面」和「代办」。

- “用计算器帮我算算38加19等于多少。” HALO 打开应用，读回结果并复算。
- “网盘的搜索框在哪儿？” 回答“百度网盘”，再说“那夸克的呢”。定位只标出位置。
- “用网易云放一首李健的传奇。” 核对客户端播放结果后，再说“停一下”。

常用指令在本机处理。部分没听懂的口语会自动交给当前模型理解，选用 API 时会提交这句指令，可能产生费用。目标不明确时会追问。[支持范围与实测耗时](docs/GUIDE.md#桌面协作与语音)

## 第一次打开

1. 完整解压到新文件夹，运行 `HALO/Halo.exe`。升级前先从托盘退出旧版。
2. 打开「设置 → 模型与 API」，连接自己的服务，或导入本地模型。
3. 点「项目办公区」，新建项目，关联文稿。试着说“把这份会议记录整理成待办，标出负责人和截止时间”。

| 想做什么 | 从这里开始 |
| --- | --- |
| 接着昨天的工作 | 在项目侧栏找回对话、资料和操作记录 |
| 找按钮、填搜索框 | 按 `Ctrl + Alt + J` 打开桌面协作。结果可用 Fish 朗读，接管后可重新定位 |
| 查表、做文件 | 说“把 到货.csv 同步到台账”，再问“查看台账变化” |
| 查微信、拟回复 | 单独打开微信助手，选定会话查看依据，发送前由你确认 |

![项目办公区，使用模拟仓库资料查表](docs/images/office.png)

本版在 Windows 11 x64 验证。桌面协作、微信和媒体控制等需要 .NET 8 桌面运行时 x64。[微软已于 2026 年 11 月 10 日停止支持 .NET 8](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core)；仅安装 .NET 10 时，相关功能尚未验证。[适配范围与隐私](docs/GUIDE.md) · [模型与训练结果](docs/MODEL.md) · [发行页](https://github.com/kevin69316/HALO/releases/latest)
