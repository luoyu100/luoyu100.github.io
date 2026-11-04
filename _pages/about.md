---
permalink: /
title: ""
seo_title: "Yu Luo (罗宇) | LLM Agents and AIOps"
description: "Yu Luo (罗宇) is a PhD student at Nankai University working on LLM agents and AIOps: multi-agent systems for incident management and failure diagnosis, abductive reasoning, and agent memory. Papers include Graph of States (ICML 2026), OpsAgent (ASE 2026), OpsMem (ISSRE 2026), and TrioXpert (ASE 2025)."
excerpt: ""
author_profile: true
geo_person: true
redirect_from: 
  - /about/
  - /about.html
---
 
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Yu Luo is currently a 2nd-year Ph.D. student at Nankai University, working under the supervision of Prof. [Yongqian Sun](https://nkcs.iops.ai/yongqiansun/). He received his Bachelor's degree in Software Engineering from Nankai University in 2025. His research interests include **AIOps, multi-agent systems, and reinforcement learning**, with a specific focus on **building collaborative multi-agent systems that leverage LLM reasoning, memory, RAG, and RL to solve complex downstream tasks**. He has published 10 papers at venues including ICML, EMNLP, KDD, ASE, and TOSEM. His public agent systems include **Graph of States** (ICML 2026, abductive reasoning with explicit belief states), **OpsAgent** (ASE 2026, self-evolving incident management), **OpsMem** (ISSRE 2026, dual-memory failure diagnosis), and **TrioXpert** (ASE 2025, multimodal incident management).

---

My recent research interests lie in:

1. **Long-horizon agent reasoning:** Building agents that maintain explicit belief states, track task progress, and recover when progress stalls. (💡 *Belief states, active reasoning*)
2. **Agentic tool use and collaboration:** Understanding how tool design and multi-agent collaboration affect evidence collection and decision-making. (💡 *Tool use, multi-agent systems*)
3. **Agent self-evolution:** Enabling agents to learn from experience through memory, reinforcement learning, and model updates. (💡 *Agent memory, self-evolution*)


# 🔥 News
- *2026.10*: &nbsp;🎉🎉 **PoS** was featured in [机器之心](https://mp.weixin.qq.com/s/WKCz1PUKyz510xMQX-5auA)!
- *2026.10*: &nbsp;🚀 Our empirical study [**ToolRCA**]({{ '/projects/toolrca/project/' | relative_url }}) on tool design for agentic RCA is now available on [arXiv](https://arxiv.org/abs/2610.05009)!
- *2026.10*: &nbsp;🚀 [**Progression of States (PoS)**]({{ '/projects/progression-of-states/project/' | relative_url }}) is now available on [arXiv](https://arxiv.org/abs/2610.01415), and its [code](https://github.com/luoyu100/PoS) has been released!
- *2026.09*: &nbsp;🚀 **Graph of States** has surpassed 30K views across all platforms and received 100+ stars on GitHub!
- *2026.08*: &nbsp;🎉🎉 Our paper “PAGE” is accepted by EMNLP 2026
- *2026.08*: &nbsp;🎉🎉 Our paper “OpsMem” is accepted by ISSRE 2026
- *2026.08*: &nbsp;🎉🎉 Our survey “Why Transformers?” is accepted by TOSEM 2026
- *2026.07*: &nbsp;🎉🎉 I start my internship as an algorithm engineer at Alibaba Cloud
- *2026.07*: &nbsp;🎉🎉 Our papers “OpsAgent” and “KRCA” are accepted by ASE 2026
- *2026.06*: &nbsp;🎉🎉 **Graph of States** was featured in [机器之心](https://mp.weixin.qq.com/s/ZC_-zurf8iV6Kbp39AHgBg)!
- *2026.05*: &nbsp;🏅 I received **Gold Reviewer** Award from ICML 2026
- *2026.05*: &nbsp;🎉🎉 Our paper “Graph of States” is accepted by ICML 2026
- *2025.09*: &nbsp;🎉🎉 Our papers “TrioXpert” and “DynamicRegress” are accepted by ASE 2025
- *2025.08*: &nbsp;🎉🎉 Our paper “PIPCell” is accepted by ISSRE 2025
- *2025.06*: &nbsp;🎉🎉 I start my internship as an algorithm engineer at Lenovo
- *2025.05*: &nbsp;🎉🎉 Our paper “FlowXpert” is accepted by KDD 2025

# 🧪 Preprint {#preprint}

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div style="width: 100%; max-width: 360px; margin: 0 auto;"><div class="badge">Arxiv 2026</div><a href="https://arxiv.org/abs/2610.05009"><img src="{{ '/images/projects/toolrca/study-design-thumbnail.webp' | relative_url }}" alt="ToolRCA Figure 2: evaluation workflow and study of tool composition, model capability, and system environment" style="padding-top: 28px; background: white;" width="100%" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

[Rethinking Tool Design for Agentic RCA: A Controlled Empirical Study](https://arxiv.org/abs/2610.05009)

**Yu Luo**, Rongchen Gao, Zhenhui Zhou, et al.

- ToolRCA studies how tools should be designed and combined for agentic root cause analysis. Through controlled experiments across models and microservice systems, it shows that more tools do not always improve diagnosis. Its findings provide practical guidance for matching tool choices to the diagnostic objective, model, and target environment.

<div class="paper-actions">
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/toolrca/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://arxiv.org/abs/2610.05009">
    <i class="fas fa-file-alt" aria-hidden="true"></i>
    <span>arXiv</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">Arxiv 2026</div><a href="https://arxiv.org/abs/2610.01415"><img src="{{ '/images/projects/pos/beyond-memory.webp' | relative_url }}" alt="PoS: explicit belief states, progression monitoring, and trapping-aware recovery beyond memory" width="100%" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

[Beyond Memory: Harnessing Long-Horizon Agents with Explicit Belief States](https://arxiv.org/abs/2610.01415)

**Yu Luo**, Jiamin Jiang, Yimin Zuo, et al.

- PoS moves beyond storing interaction history by maintaining explicit belief states of the current world and unresolved task requirements. It checks their consistency and tracks progression to detect when an agent keeps acting without making useful progress. Trapping-aware recovery redirects subsequent actions based on how the agent is stuck and what remains unresolved.

<div class="paper-actions" style="flex-wrap: wrap; overflow: visible;">
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/progression-of-states/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--wechat" target="_blank" rel="noopener" href="https://mp.weixin.qq.com/s/WKCz1PUKyz510xMQX-5auA">
    <i class="fas fa-paper-plane" aria-hidden="true"></i>
    <span>机器之心</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://arxiv.org/abs/2610.01415">
    <i class="fas fa-file-alt" aria-hidden="true"></i>
    <span>arXiv</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/luoyu100/PoS">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://huggingface.co/papers/2610.01415">
    <img src="{{ '/images/hugging-face.svg' | relative_url }}" alt="" aria-hidden="true" width="18" height="18" style="width: 18px; height: 18px; flex: none;">
    <span>Hugging Face</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

# 📝 Publications 

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ICML 2026</div><a href="https://arxiv.org/abs/2603.21250"><img src='images/graph-of-states.png' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Graph of States: Solving Abductive Tasks with Large Language Models](https://arxiv.org/abs/2603.21250)

**Yu Luo**, Rongchen Gao, Lu Teng, et al.

- Graph of States is a general-purpose neuro-symbolic framework for abductive reasoning that grounds multi-agent collaboration in structured belief states, uses a causal graph and state machine to constrain reasoning transitions, and turns unconstrained exploration into a directed search that consistently improves performance on complex real-world abductive tasks.

<div class="paper-actions">
  <a class="paper-story-link" target="_self" href="{{ '/projects/graph-of-states/' | relative_url }}">
    <i class="fas fa-book-open" aria-hidden="true"></i>
    <span>Read the story</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/graph-of-states/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--wechat" target="_blank" rel="noopener" href="https://mp.weixin.qq.com/s/ZC_-zurf8iV6Kbp39AHgBg">
    <i class="fas fa-paper-plane" aria-hidden="true"></i>
    <span>机器之心</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/gaorch85/Graph-of-States">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--slide" target="_blank" rel="noopener" href="{{ '/assets/slides/GoS-presentation.pdf' | relative_url }}">
    <i class="fas fa-file-powerpoint" aria-hidden="true"></i>
    <span>Slide</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">EMNLP 2026</div><a href="{{ '/assets/papers/2026/11/PAGE.pdf' | relative_url }}"><img src='images/page.png' alt="PAGE progress-aware reinforcement learning framework" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[PAGE: Progress-Aware Reinforcement Learning with Hierarchical Advantage for Long-Horizon GUI Agents]({{ '/assets/papers/2026/11/PAGE.pdf' | relative_url }})

Qingliang Zhang, Yongqian Sun, Yuanhong Cai, Xiaohui Nie, Jiaju Wang, **Yu Luo**, et al.

*PDF updated: November 2026.*

- PAGE is a progress-aware reinforcement learning framework for long-horizon GUI agents that replaces sparse outcome feedback with automatically constructed progress rewards and combines inter-rollout and subtask-level advantages for fine-grained credit assignment. With an 8B vision-language model, PAGE achieves a 79.3% average success rate across three long-horizon GUI scenarios, outperforming the GRPO baseline by 16.0 percentage points.

<div class="paper-actions">
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/ZQlQZ/PAGE">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ASE 2026</div><a href="https://arxiv.org/abs/2510.24145"><img src="{{ '/images/opsagent.png' | relative_url }}?v=20260528" alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[OpsAgent: An Evolving Multi-agent System for Incident Management in Microservices](https://arxiv.org/abs/2510.24145)

**Yu Luo**, Jiamin Jiang, Jingfei Feng, et al.

- OpsAgent is a lightweight and self-evolving multi-agent framework for incident management that transforms heterogeneous observability data into structured textual evidence, coordinates specialized agents for transparent diagnosis, and continuously improves through both model refinement and accumulated operational experience.

<div class="paper-actions">
  <a class="paper-story-link" target="_self" href="{{ '/projects/opsagent/' | relative_url }}">
    <i class="fas fa-book-open" aria-hidden="true"></i>
    <span>Read the story</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/opsagent/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/Johnn13/OpsAgent">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ISSRE 2026</div><a href="https://nkcs.iops.ai/wp-content/uploads/2026/08/ISSRE26-OpsMem.pdf"><img src='images/opsmem.png' alt="OpsMem dual-memory reasoning framework" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[OpsMem: Dual-Memory Reasoning with Cross-Memory Resonance for Failure Diagnosis](https://nkcs.iops.ai/wp-content/uploads/2026/08/ISSRE26-OpsMem.pdf)

Yongqian Sun, Rongchen Gao, **Yu Luo**, Wenwei Gu, et al.

- OpsMem is a dual-memory framework for failure diagnosis that couples a graph-structured short-term memory of the evolving diagnostic state with a long-term memory of reusable operational experience. Through cross-memory resonance, it activates state-relevant cases and procedures during multi-agent diagnosis, then consolidates solved incidents into long-term memory for continual improvement.

<div class="paper-actions">
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/opsmem/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://arxiv.org/abs/2607.11357">
    <i class="fas fa-file-alt" aria-hidden="true"></i>
    <span>arXiv</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/gaorch85/OpsMem">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">TOSEM 2026</div><a href="https://nkcs.iops.ai/wp-content/uploads/2026/08/TOSEM26-WhyTransformer.pdf"><img src='images/why-transformers.png' alt="Overview of Transformers in AIOps survey" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Why Transformers? A Comprehensive Overview of Transformers in Artificial Intelligence for IT Operations](https://nkcs.iops.ai/wp-content/uploads/2026/08/TOSEM26-WhyTransformer.pdf)

Binpeng Shi, Shenglin Zhang, Jingya Wang, Bowen Hao, Minyi Shao, **Yu Luo**, et al.

- This survey provides a comprehensive overview of Transformers in AIOps, organizing representative work by data modality, operational target, modeling principle, and methodological approach. It further explains why Transformers suit AIOps through a capability framework, consolidates evaluation resources and strategies, and distills practical guidance for applying Transformer-based systems in real operations.
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ASE 2026</div><a href="https://arxiv.org/abs/2607.01788"><img src='images/krca.png' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[KRCA: An Efficient Root Cause Analysis System in Hyper-Scale Microservice Systems via Agentic AI](https://arxiv.org/abs/2607.01788)

Jiamin Jiang, Jingfei Feng, **Yu Luo**, Qingliang Zhang, et al.

- KRCA is an end-to-end root cause analysis system for hyper-scale microservice systems that uses API-level drilldown to prune massive service dependencies, instantiates skeleton-based causal graphs from anomalous metrics, and coordinates memory-augmented agents to verify causality and generate failure reports. Evaluated on 300 real-world failures and deployed at Kuaishou, it improves root-cause localization and failure-type classification while reducing average diagnosis time by 77.3%.
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ASE 2025</div><a href="https://nkcs.iops.ai/wp-content/uploads/2025/10/TrioXpert1.pdf"><img src='images/trioxpert.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[TrioXpert: An Automated Incident Management Framework for Microservice System](https://nkcs.iops.ai/wp-content/uploads/2025/10/TrioXpert1.pdf)

Yongqian Sun, **Yu Luo**, Xidao Wen*, Yuan Yuan, et al.

- TrioXpert is an end-to-end framework for incident management in microservice systems that leverages multimodal data and LLM-based collaborative reasoning to handle AD, FT, and RCL tasks with high interpretability. It significantly outperforms baselines across multiple benchmarks.

<div class="paper-actions">
  <a class="paper-story-link" target="_self" href="{{ '/projects/trioxpert/' | relative_url }}">
    <i class="fas fa-book-open" aria-hidden="true"></i>
    <span>Read the story</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--project" target="_self" href="{{ '/projects/trioxpert/project/' | relative_url }}">
    <i class="fas fa-project-diagram" aria-hidden="true"></i>
    <span>Project</span>
    <i class="fas fa-arrow-right paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://arxiv.org/abs/2506.10043">
    <i class="fas fa-file-alt" aria-hidden="true"></i>
    <span>arXiv</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--code" target="_blank" rel="noopener" href="https://github.com/luoyu100/TrioXpert">
    <i class="fas fa-code" aria-hidden="true"></i>
    <span>Code</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
  <a class="paper-story-link paper-story-link--slide" target="_blank" rel="noopener" href="{{ '/assets/slides/industry-31-slides.pdf' | relative_url }}">
    <i class="fas fa-file-powerpoint" aria-hidden="true"></i>
    <span>Slide</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ASE 2025</div><a href="https://nkcs.iops.ai/wp-content/uploads/2025/09/Mengyao__SiameseLSTM.pdf"><img src='images/dynamicregress.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Adaptive Performance Regression Detection via Semi-Supervised Siamese Learning](https://nkcs.iops.ai/wp-content/uploads/2025/09/Mengyao__SiameseLSTM.pdf)

Yongqian Sun, Mengyao Li, Xiao Xiong, Lei Tao, Yimin Zuo, Wenwei Gu, Shenglin Zhang*, Junhua Kuang, **Yu Luo**, et al.

- DynamicRegress is an adaptive performance regression detection framework that jointly models multi-dimensional KPIs and workload context with a semi-supervised Siamese LSTM, enabling accurate comparison of variable-length traces under dynamic loads. Deployed on Huawei Cloud, it achieves an F1 score of 0.958 with real-time detection latency.
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">ISSRE 2025</div><a href="https://nkcs.iops.ai/wp-content/uploads/2025/08/PIPCell_ISSRE_CameraReady_v5.pdf"><img src='images/pipcell.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Predicting the Impact of Parameter Adjustments on Cellular Networks](https://nkcs.iops.ai/wp-content/uploads/2025/08/PIPCell_ISSRE_CameraReady_v5.pdf)

Yongqian Sun, Qingliang Zhang, **Yu Luo**, Mingjie Li*, et al.

- PIPCell is a two-phase predictive framework for estimating how transmission power and cell individual offset adjustments affect cellular network metrics, combining domain-knowledge calibration with graph-organized Transformers to model intervention effects and inter-metric dependencies. On real-world China Mobile data, it improves over strong baselines by up to 25.8% in RMSE and 59.0% in sMAPE.

<div class="paper-actions">
  <a class="paper-story-link paper-story-link--slide" target="_blank" rel="noopener" href="{{ '/assets/slides/PIPCell_v2.pdf' | relative_url }}">
    <i class="fas fa-file-powerpoint" aria-hidden="true"></i>
    <span>Slide</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>

<div class='paper-box'><div class='paper-box-image' style="transition: transform 0.3s ease; cursor: pointer; position: relative; z-index: 10;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"><div><div class="badge">KDD 2025</div><a href="https://nkcs.iops.ai/wp-content/uploads/2026/01/FlowXpert-Expertizing-Troubleshooting-Workflow-Orchestration-with-Knowledge-Base-and-Multi-Agent-Coevolution.pdf"><img src='images/flowxpert.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[FlowXpert: Expertizing Troubleshooting Workflow Orchestration with Knowledge Base and Multi-Agent Coevolution](https://nkcs.iops.ai/wp-content/uploads/2026/01/FlowXpert-Expertizing-Troubleshooting-Workflow-Orchestration-with-Knowledge-Base-and-Multi-Agent-Coevolution.pdf)

Binpeng Shi, **Yu Luo**, Jingya Wang, Yongxin Zhao, et al.

- FlowXpert is a troubleshooting workflow orchestration framework that uses LLMs to build an incident-aware knowledge base and applies reinforcement learning with AI feedback to improve workflow generation. Evaluated on OpsFlowBench and deployed in Huawei Cloud’s datacenter, it demonstrated effectiveness in supporting engineers and AI agents.

<div class="paper-actions">
  <a class="paper-story-link paper-story-link--slide" target="_blank" rel="noopener" href="{{ '/assets/slides/slides-KDD25-FlowXpert.pdf' | relative_url }}">
    <i class="fas fa-file-powerpoint" aria-hidden="true"></i>
    <span>Slide</span>
    <i class="fas fa-external-link-alt paper-story-link__arrow" aria-hidden="true"></i>
  </a>
</div>
</div>
</div>


# 🎖 Honors and Awards
- **Ph.D.:** 🎓 First-Class Scholarship (2026), 🎓 Postgraduate Recommendation Scholarship (2025, 3/51), 🎓 Merit and Competence Scholarship (2025).
- **Undergraduate:** 📝 Distinguished Undergraduate Thesis Award (2025), 🎓 Merit and Competence Scholarship (2024), 🎓 Academic Excellence Scholarship (2023).

# 📖 Educations
- *2025.06 - present*, PhD, Software Engineering, Nankai University, China, advisor [Yongqian Sun](https://nkcs.iops.ai/yongqiansun/)
- *2021.09 - 2025.06*, undergraduate, Software Engineering, Nankai University, China

<!-- # 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/) -->

# 💻 Internships
- *2026.07 - present*, Algorithm Engineer Intern at Alibaba Cloud, China, Mentor: [Xidao Wen](https://scholar.google.com/citations?user=1aehrpYAAAAJ&hl=en).
- *2025.06 - 2026.01*, Algorithm Engineer Intern at Lenovo, China.

# 🎤 Invited Talks
- *2026.06*: "Graph of States: Solving Abductive Tasks with Large Language Models", AITIME Community, [Link](https://www.bilibili.com/video/BV1zLL96dELo/?share_source=copy_web&vd_source=46fea0c86812502b4bd703eca52de309&t=2193&sessionid=)

# ⛪ Services
- ICML26 (Gold Reviewer)
- ARR (Reviewer): EMNLP (May 2026 cycle); NAACL and COLING (October 2026 cycle).

# Visitors

<div style="margin-top: 1rem; text-align: center;">
  <div style="width: 70%; margin: 0 auto;">
    <script
      type="text/javascript"
      id="mapmyvisitors"
      src="//mapmyvisitors.com/map.js?d=XzjopC4LS8uUkOWtd9w_d0mJ0Voq7X6HYSwP7MLrqw8&cl=ffffff&w=a">
    </script>
  </div>
</div>
