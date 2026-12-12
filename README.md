# ASTRA CellGemma（网页版）

**[English](README.en.md)** · ASTRA 虚拟细胞实验台 · MLX 4-bit · by JLiu @ASTRA

这是 ASTRA CellGemma 的本地网页版：一个小小的 Python 服务跑在你自己的 Apple Silicon Mac 上，页面在浏览器里打开，CellGemma 的虚拟细胞扰动预测在本机完成。选一个细胞背景，加药、敲低或激活基因、刺激细胞因子，或者设定临床治疗条件，模型给出转录组响应，用来在进细胞房之前缩小 RT-qPCR 和 RNA-seq 的验证清单。

模型、上传的表达表和预测结果都留在本机。没有桌面应用，也没有 MCP server。页面在仓库里是构建好的，它的源码不公开。

## 看一眼

[![实验画布](docs/screenshots/canvas.zh.png)](docs/screenshots/canvas.zh.png)

实验画布。左边走完三步——选细胞背景与数据、选扰动、设重复并运行——结果就在右边的图上原地展开：这一轮是 A549（`tahoe`）加 Panobinostat，上调 126 个基因、下调 125 个。点图片可以放大。

| 差异响应 | 表达散点 |
|---|---|
| [![差异响应：上调和下调基因的条形图与表格](docs/screenshots/response.zh.png)](docs/screenshots/response.zh.png) | [![表达散点：基线表达与预测表达](docs/screenshots/scatter.zh.png)](docs/screenshots/scatter.zh.png) |

**差异响应**把这一轮排在最前面的基因画成条形图、列成表格，能导出 SVG 和 CSV；**表达散点**画的是残差最大的 200 个基因，横轴是基线表达，纵轴是预测表达。

[![入门教程：原理与实验操作指南](docs/screenshots/guide.zh.png)](docs/screenshots/guide.zh.png)

**入门教程**是写给进细胞房之前的人看的：模型怎么工作、结果怎么读、验证清单怎么缩小，带五个官方示例，一键载入画布。

## 快速开始

需要 Apple Silicon Mac、macOS 27 或更新的版本、Python 3.11 或更新的版本。Windows 和 Linux 不支持，原因见下面的「硬件与系统要求」。页面已经构建好在仓库里，除了下面这一组 Python 包，什么都不用装。

```sh
# 1. 把仓库下载到本机，进入仓库的文件夹
# 2. 一个 Python 环境，服务端和引擎都装在里面
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
# 3. 启动本地服务，它会自己打开浏览器
python -m cellgemma_web
```

打开的是 <http://127.0.0.1:8765>。第一次使用时，点右上角的「下载模型」把 4-bit 模型（约 4.5 GB）下载下来；下载完成以后回到画布，选好细胞背景就可以运行。终端里按 Ctrl-C 停止服务。

```sh
python -m cellgemma_web --help
#   --port 8800      换一个端口
#   --data-dir DIR  模型、结果和上传的文件放在哪里
#   --no-open       启动后不打开浏览器
```

连 PyPI 很慢或连不上时可以换镜像：`pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple`。模型的来源也可以在「下载模型」的窗口里换成别的地址（只接受 `https://`）。

## 这个版本有的

- 四步画布：选细胞背景与数据 → 选扰动类型与条件 → 设重复并运行 → 结果在图上原地展开
- 差异响应、表达散点、采样质控、实验概览；每一轮都能查看实际使用的 Prompt，并复制对应的 Python / CLI 代码
- 内置原理与实验操作指南、decoder 推荐向导，以及 19 种常用药物的试剂库（SMILES、默认浓度、PubChem CID、机制）；试剂库以外的药，输入英文名联网查结构
- `tahoe` 和 `k562` 自带各 100 个真实的对照单细胞，选好就能跑；其余 decoder 上传一张 CSV / TSV 表达表即可
- 下载模型：可以暂停、接着下、放弃；从别处拿到的模型文件夹可以先逐个文件校验再用；也可以直接填一个已有文件夹的路径
- 中文 / 英文界面，明暗主题

**还没有搬过来的**（界面里先不显示）：从单细胞文件生成表达表的数据预处理、通路富集、一次运行多个处理并对比。引擎里生成表达表的那部分代码（`engine/prepare.py`）已经在仓库里，只是页面还没有接上。

## 原理

CellGemma 是基于 Gemma 4 E4B、专为单细胞转录组扰动预测设计的两阶段模型。一轮预测分两步：

1. **残差预测**。Prompt 由固定的指令前缀、扰动描述（药物的结构与浓度，或要扰动的基因、细胞因子）、对照细胞里表达量最高的一批基因、以及该数据集的平均响应组成。模型按影响幅度输出有序的 `+GENE` / `−GENE` token，表示这次扰动相对于平均响应特有的部分。
2. **解码**。数据集专属的小型 MLP（下称 decoder）把残差还原成基因面板上的定量表达和 Log2 FC。

本项目的引擎用 MLX 以 4-bit 量化运行这个模型，权重约 4.1 GB，一台 Apple Silicon Mac 就够了。

## 硬件与系统要求

| 项目 | 要求 |
|---|---|
| 系统 | macOS 27 或更新的版本（引擎里的 MLX 要求；更早的系统上引擎加载不了） |
| 芯片 | Apple Silicon（M1 及更新的型号；MLX 的 GPU 推理只在 Apple Silicon 上运行） |
| 其他系统 | 不支持。引擎只在 Apple Silicon 的 Mac 上运行和验证过；在 Windows 和 Linux 上，服务不启动引擎，所以不能预测 |
| 统一内存 | 最低 12 GB，推荐 16 GB 以上 |
| 可用内存 | 引擎加载好以后至少 5.5 GB |
| Python | 3.11 或更新的版本（在 3.12 上验证的） |

引擎在服务第一次需要它的时候启动，加载模型约 7 秒；之后一轮 `samples=1`、`max_tokens=512` 约 7–10 秒（都是在开发机上量的）。15 分钟没有请求，引擎自己退出，把内存还回去。

## 模型

本仓库不包含模型权重。引擎需要一个模型文件夹，结构如下：

```
<模型文件夹>/
├── config.json
├── model.safetensors              # 4-bit 权重；分片时改用 model.safetensors.index.json
├── tokenizer.json
├── controls_sample.json           # 各 decoder 的对照细胞
├── kg_sentences.json              # 基因的功能描述，基因和细胞因子模式的 Prompt 会用到
└── decoders/
    └── <decoder>/
        ├── mean_delta_global.json # 该数据集的平均响应
        └── model.safetensors      # 该数据集的 MLP
```

模型文件夹按这个顺序查找：环境变量 `CELLGEMMA_MODEL` → 上次选过的文件夹 → 仓库的 `model/` → 数据目录的 `model/` → 服务自己下载的模型（数据目录的 `models/` 下，4-bit 在前）。

### 下载模型

在页面右上角点「下载模型」。默认从 Hugging Face 下载 4-bit 版本（`bsisduck/cellgemma-e4b-mlx-4bit`，约 4.5 GB）；也可以选 16 位的版本（约 15.6 GB，慢一倍）。下载完成以后服务自动改用它。

- 中断之后可以接着下。每个文件先存成 `.part`，下完核对大小和 sha256 才算数。
- 「暂停」保留已经下到的部分，「放弃」把它删掉。
- 同一个窗口里可以「校验现有文件夹」：从网盘或其他途径拿到的模型文件夹先逐个文件核对，没有问题就能直接使用。

核对用的是仓库里的清单（`model-manifests/`）：模型仓库固定在某一个提交上，每个文件的大小和 sha256 都记在里面，由 `scripts/gen_model_manifest.py` 生成。所以同一份清单既管下载下来的文件，也管从别处拿到的文件；换一个来源下载也不影响核对。

## 内置的 decoder

| decoder | 细胞背景与数据来源 | 扰动类型 | 基因面板 | 对照细胞 |
|---|---|---|---|---|
| `tahoe` | A549，Tahoe-100M 药物筛选 | 药物 | 19,720 | 内置 100 个 |
| `k562` | K562，Replogle 全基因组 CRISPRi | 基因 | 18,238 | 内置 100 个 |
| `l1000` | 多细胞系，LINCS L1000 | 药物 | 11,923 | 需上传 |
| `sciplex` | A549 / K562 / MCF7，sci-Plex | 药物 | 18,947 | 需上传 |
| `emeraldbay` | 多个癌细胞系，Emerald Bay | 药物 | 19,860 | 需上传 |
| `rpe1` | RPE1，Replogle Perturb-seq | 基因 | 18,238 | 需上传 |
| `hepg2` | HepG2，Nadig Perturb-seq | 基因 | 18,238 | 需上传 |
| `jurkat` | Jurkat，Nadig Perturb-seq | 基因 | 18,238 | 需上传 |
| `norman` | K562 CRISPRa，Norman 2019 | 基因 | 18,149 | 需上传 |
| `vcc` | H1 干细胞，Virtual Cell Challenge | 基因 | 18,080 | 需上传 |
| `parse` | 人类 PBMC，Parse 90 细胞因子图谱 | 细胞因子 | 18,330 | 需上传 |
| `dong` | 原代免疫细胞，Dong | 细胞因子 | 14,985 | 需上传 |
| `tisch` | 患者肿瘤微环境，TISCH | 临床 | 18,542 | 需上传 |

「需上传」的 decoder 没有内置对照细胞，要提供自己的 log 归一化表达表（CSV 或 TSV，行名是人大写 HGNC 基因符号，与基因面板至少匹配 200 个基因）。在画布第一步点「上传 CSV / TSV」：文件先发给本地服务，保存在数据目录的 `uploads/` 下，预测时用的是服务给出的那个路径，别的路径一律不收。

`tahoe` 一行里的「A549」只是内置对照细胞所在的细胞系，不是它适用的范围：这个 decoder 对应整个 Tahoe-100M（50 个癌细胞系）。换一个细胞系时，要提供它自己的未处理（溶剂对照）细胞的表达表。画布第一步和指南里的 decoder 表写着每个 decoder 适合什么样的样本。

## 读结果之前

- **decoder 要和数据来源匹配。** 当前模型跨 decoder 的泛化能力较弱：选错了 decoder，引擎照样算出一组数值，但参考性很差。拿不准时用界面里的推荐向导。
- **`top_up` / `top_down` 不是阈值筛选出来的差异基因列表。** 其中 `model_predicted: false` 的行模型并没有输出，它的变化只是数据集的平均响应。模型自己的排名在 `consensus_top_up` / `consensus_top_down`。
- **采样带随机性。** 正式的轮次用 3–5 次重复，看重复之间的共识，而不是只看一次输出。
- **药名和结构在这一版里只按文字比。** 试剂库里的药名配了一段不一样的 SMILES 时，运行按钮是关着的。页面不比较结构，所以同一个化合物换一种 SMILES 写法，它也当成对不上：这时改用试剂库里的那一段 SMILES，或者把药名换成试剂库里没有的。

## 准不准

量过的地方、怎么量的、全部数字，都在 [`docs/validation.md`](docs/validation.md)。引擎和桌面版是同一份代码，那里的数字在这里同样成立。要点：

- **照参考实现做的部分对得上。** prompt 的文字和 token 与模型卡逐字相同；decoder 与模型卡的实现相差在 float32 的舍入级别（最大 8.8×10⁻⁶）。
- **4 位量化会换掉排在最前面的基因的次序。** 贪心解码时它和全精度模型几乎第一步就不同。沿全精度走出的路径逐步看：全精度选中的基因，97% 仍在 4 位模型的前十里，44% 的步骤里它的第一选择和全精度相同。所以结果按「排在前面的是哪些基因」来读，不要按某一个基因排第几；并且用 3–5 次重复取共识。
- **和 16 位模型比，差别不比采样噪声大。** 同一个种子各跑一遍，两个模型平均列出 1.3 个相同的基因就分开了；但 3 次重复合成一个排名以后，两者的前 100 个基因重合 0.6，和实测的吻合只差 0.01 到 0.02。
- **和实测的吻合。** 在 4 个 Replogle 敲低上（模型训练时见过的数据），按默认设置（512 token、3 次重复），预测与实测变化最大的 500 个基因的 Spearman 是 0.72，全部基因是 0.49；输出放到 2,048 token 以上，分别是 0.81 到 0.82 和 0.45 到 0.50。在一组模型没见过的数据（PIE）上接近随机。预测是待实验验证的假设。

## 目录结构与测试

```
cellgemma_web/   本地服务（Python，FastAPI）：页面的接口、引擎进程、模型下载、保存的结果
engine/          Python / MLX 推理引擎，由服务作为一个进程启动
web/             页面，构建好的（HTML、JS、CSS），由服务提供；源码不公开
model-manifests/ 模型的清单：仓库的提交、每个文件的大小和 sha256
scripts/         gen_model_manifest.py 生成清单；verify/ 是核对引擎的脚本
tests/           服务端的测试
docs/            validation.md：验证记录
```

页面只通过 `/api/` 下的接口和服务端说话，接口只回答本机的页面：`GET /api/status`、`GET /api/decoders`、`POST /api/rounds`、`GET /api/events`（服务端推送的事件：一轮的进度、下载的进度）、`GET /api/models/catalog`、`POST /api/models/download` 等。没有本地服务的页面（直接打开、或地址里带 `?mock`）显示的是示例数据，不能预测。

改了服务端的代码之后跑测试：

```sh
python -m unittest discover -s tests -p "test_*.py"          # 服务端：引擎进程、模型下载、接口、事件流
cd engine && python -m unittest discover -s tests            # 引擎，不加载模型
```

改引擎的代码之前先读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 数据与隐私

- 推理全部在本机完成，上传的表达表和预测结果不离开电脑。本地服务只监听 `127.0.0.1`，只回答从它自己的地址打开的页面。
- 联网只用于两件事：下载模型（Hugging Face，或你填的别的 `https://` 地址），以及查询公开数据库：试剂库以外的化合物查 PubChem 或 NCI Cactus，基因信息查 mygene.info。发出去的只有药名、SMILES 和基因符号，不含表达数值。
- 数据目录默认是 `~/Library/Application Support/ai.astra.cellgemma-web`，可用 `CELLGEMMA_DATA_DIR` 修改。里面是上次选的模型文件夹、服务自己下载的模型、上传的表达表（`uploads/`），以及保存下来的结果（`rounds/`，默认只保留最新的 100 轮）。每一轮存两个文件：`pred_<时间>_<进程号>_<数据集>.json` 是结果，`<同名>.full.json` 是面板上每个基因的数值。

## 许可

本仓库里的代码（服务端和引擎）以 [Apache License 2.0](LICENSE) 发布，版权所有 © 2026 JLiu，与上游模型采用的许可一致。页面只以构建好的形式放在 `web/` 里，它的源码不公开。

页面用到的第三方库（React；网络图由 cosmos.gl 绘制，OpenJS Foundation 的孵化项目；等等，多为 MIT 许可）不在本仓库许可的范围内，它们的版权声明都在 `web/THIRD-PARTY-NOTICES.txt` 里。

CellGemma 是 Google DeepMind 发布的模型（Apache 2.0），本仓库不包含它的权重；模型文件夹里的 decoder 和对照细胞所基于的数据集（Tahoe-100M、Replogle、LINCS L1000 等）有各自的使用条款。这些都不在本仓库许可的范围内。

本项目是独立的第三方项目，与 Google DeepMind 没有关联，也未得到它的认可或背书。

## 联系

JLiu @ASTRA · [1cellbio.com](https://1cellbio.com)

微信扫码，交流使用反馈：

<img src="docs/wechat-qr.png" alt="微信二维码" width="220">

## 免责声明

仅供科研与教学探索，不用于临床诊断。预测结果为计算假设，需湿实验验证。
