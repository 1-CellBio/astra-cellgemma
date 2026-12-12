# 贡献指南

构建和测试的命令在 [README](README.md) 的「目录结构与测试」一节。改代码之前，先读下面这一节。

## 科学正确性

页面报告出来的每个数，都经过同一条链：模型看到什么（prompt），怎么采样，几个样本怎么合成一份名单，decoder 怎么把名单变成表达变化，服务端怎么把结果原样交给页面。链上的每一处都可以改，但不能随手改。一个看着很小的改动，就能让新结果和 `docs/validation.md` 里的数对不上，也和已经存下来的老结果对不上。

### 动之前要做的四件事

下面各表里的东西，要改就先做完这四步：

1. **先量后改。** 用 `scripts/verify/` 里的脚本量出改前改后的差别，命令在 `docs/validation.md` 第 10 节。没量过的改动不提。
2. **结果只加不改。** 结果 JSON 里已有的字段，名字、含义和长度都不变；新东西用新字段加进去，已经存下来的结果要还能照常读。去掉名单截断时加了一个 `decoder_input` 字段，说明这一轮 decoder 拿到了什么，新结果因此能和老结果分开。
3. **让测试跟着改。** 下面每一行都写了守着它的测试。改动让其中一个失败时，先弄清那个测试守的是什么，再决定是改代码还是改测试。
4. **把数写进记录。** 改动改变了哪些数，写进 `docs/validation.md`。对外的说法跟着更新：两份 README 的「准不准」、界面上的提示。只说量过的数。

### 模型看到什么（`engine/engine.py`）

| 什么 | 在哪 | 守着它的测试 |
|---|---|---|
| prompt 的模板 | `PREAMBLE`，以及 `prepare` 里拼 prompt 的那一段：扰动块、`Source:`、`Mean Global prediction:`、`Target:`，前后的对话标记 | `PromptGoldenTests.test_prompt_template_matches_golden` 把 5 种请求的 prompt 逐字节和 `engine/tests/golden_prompts.json` 比。和模型卡是否一致，由 `scripts/verify/prompt_parity.py` 量 |
| `Source:` 和 `Mean Global prediction:` 里的基因表 | `top_genes`：按表达取前 1,000 个正值基因。`baseline` 是对照表达加 `mean_delta`，不小于 0 | 同上的 golden prompt。并列值会换掉第 1,000 个是谁，影响量在 `scripts/verify/tie_check.py` |
| 扰动怎么写成文字 | `_build_perturbation`：药物写三行（名称、SMILES、浓度）；基因敲低用知识图谱里的句子；细胞因子先过别名表 `CYTOKINE_ALIAS_MAP`；只有 Panobinostat 省略 SMILES 时用内置的 `PANOBINOSTAT_SMILES` | `PerturbationValidationTests` 的 6 个测试：缺参数就报错，不替用户补默认值 |
| 对照细胞、`mean_delta`、decoder 权重 | 模型文件夹（不入库） | 没有测试。它们是量出来的数据，不是代码；换一份，`docs/validation.md` 里的数都要重量 |

### 模型怎么采样

| 什么 | 在哪 | 守着它的测试 |
|---|---|---|
| 采样参数 | `predict` 里的 `make_sampler(temp=…, top_p=0.95, top_k=64)`；引擎的默认是 `temperature 0.7`、`max_tokens 512`、`samples 3` | `PredictShapeTests.test_predict_parses_ranks_and_decodes` 和 `SamplerHeartbeatTests.test_predict_hands_the_wrapped_sampler_to_mlx_lm`：传给采样器的必须是 `{temp 0.7, top_p 0.95, top_k 64}`，`max_tokens` 是 512 |
| 页面发出去的默认值 | 页面没说的时候是 `samples 1`、`max_tokens 512`、`temperature 0.7`。页面的源码不公开，守着它的是那边的测试 | 没有公开的测试 |
| 没给浓度时用哪个 | 试剂库里有记录的用记录，库里没有的是 0.5 µM（试剂库在页面里，源码不公开） | 没有公开的测试 |
| Python 环境 | `requirements.txt` 锁定的版本。`mlx` 和 `mlx-lm` 决定采样怎么实现 | 没有测试。升级这两个包之后，重跑 `scripts/verify/replogle_long.py`，再用 `replogle_pipelines.py` 和 `docs/validation.md` 第 7 节比，看和实测的吻合有没有变 |

### 输出怎么变成结果（`engine/engine.py`）

| 什么 | 在哪 | 守着它的测试 |
|---|---|---|
| 解析模型的输出 | `parse_output`：只认 `+基因` 和 `-基因`，不在面板里的丢掉，重复的只留第一次 | `PredictShapeTests.test_predict_parses_ranks_and_decodes`。和模型卡保留重复的做法差多少，量在 `docs/validation.md` 第 5、6 节 |
| 几个样本怎么合成一份名单 | `aggregate_scores`：名次的倒数，上调为正、下调为负，按样本数平均。`consensus_lists`、`ranked_sides`：完整排名，不截 | `ConsensusListsTests` 的 3 个测试。`DecoderInputTests.test_the_decoder_gets_every_listed_gene` 还断言 decoder 收到的就是完整名单，结果里 `decoder_input` 是 `full_ranking` |
| decoder | `decoder_delta`：13 个特征怎么构造，输出怎么变成残差 | 单元测试只守形状和前后一致（`FullProfileTests` 的 2 个测试）。数值和模型卡的类是否一致，由 `scripts/verify/greedy_prefix.py --backend torch32 --check-decoder` 量，没有测试自动守着 |
| 结果 JSON 的字段 | `predict` 返回的 `result` | `FullProfileTests` 的 2 个测试 |
| 缓存的小节有多长 | `top_up`、`top_down` 各最多 30 行；`scatter` 最多 200 行；`per_sample_tokens` 每个样本最多 200 个；`stage1_tokens` 最多 100 个 | `FullProfileTests.test_cached_sections_keep_their_size`、`DecoderInputTests.test_the_cached_sections_keep_their_size` |

### 服务端怎么把引擎接给页面（`cellgemma_web/`）

| 什么 | 在哪 | 守着它的测试 |
|---|---|---|
| 引擎进程 | `sidecar.py`：一次只接一个请求；引擎自己说的拒绝照原话传（`EngineRefused`，回答 400）；引擎没启动起来或中途退出时，提示里带上它最后写的几行（`EngineFailed`，回答 503），下一次请求重新启动它 | `tests/test_engine.py` 的 11 个测试 |
| 一轮的结果存成什么 | `rounds.py`：`pred_<时间>_<进程号>_<数据集>.json` 是不带 `full_profile` 的结果，`<同名>.full.json` 只放 `full_profile`；只读自己写过的那种文件；保留最新的 100 轮 | `tests/test_rounds.py` 的 7 个测试 |
| 页面能请求什么 | `app.py`：`ROUND_KEYS` 是一轮能带的参数，别的一律拒；`input_file` 只收上传到数据目录的文件；只回答本机的页面（看 `Host` 和 `Origin`）；POST 必须是 JSON | `tests/test_app.py` 的 24 个测试，其中 5 个对着真正跑起来的服务问 |
| 下载和校验模型 | `models.py`：逐个文件下载，`.part` 接着下，每个文件对清单核 sha256；清单里标了 `optional` 的文件没有也行；线程出什么事，状态都不会留在“下载中” | `tests/test_models.py` 的 24 个测试 |
| 运行中发生的事怎么告诉页面 | `events.py`：一页一条事件流；跟不上的页面丢消息，没有人等它；服务停止时所有流都结束，不然页面开着服务就停不下来（`serve.py`） | `tests/test_events.py` 的 7 个测试；`tests/test_app.py` 的 `test_the_server_stops_though_a_page_is_still_listening` |

页面的源码不公开，所以这张表停在服务端这一头。页面那边对着同一个接口有自己的测试；接口变的时候，两边一起改，两边的测试一起跑。一轮能带哪些参数以 `ROUND_KEYS` 为准，哪些功能开着以 `FEATURES` 为准，页面那边的表和这两处是同一张。

### 加一个模型或一个数据集时

在上面对应的表里给它加一行：prompt 怎么拼，采样参数是什么，输出怎么解析，由哪个测试守着。量过之前，不在任何文档里说它准不准。

加一个可以下载的模型时，用 `scripts/gen_model_manifest.py` 生成 `model-manifests/<id>.json`；页面上排在前面的是 `cellgemma_web/config.py` 里的 `PREFERRED_VARIANT`。
