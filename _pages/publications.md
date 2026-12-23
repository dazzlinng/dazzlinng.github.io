---
permalink: /publications/
title: 论文发表
layout: academic
description: 段宇昊在 BESC 2026 发表的第一作者论文 AuditLegalQA，研究公共部门审计问答的答案正确性与法条适用性。
---
{% assign paper = site.data.academic.publication %}
<header class="page-intro">
  <p class="eyebrow" lang="en">Publications</p>
  <h1>论文发表</h1>
</header>

<article class="publication" id="audit-legal-qa" aria-labelledby="paper-title">
  <p class="eyebrow">{{ paper.venue }} · 第一作者</p>
  <h2 id="paper-title" lang="en">{{ paper.title }}</h2>
  <p class="author-line" lang="en">{% for author in paper.authors %}{% unless forloop.first %}, {% endunless %}{% if forloop.first %}<strong>{{ author }}</strong>{% else %}{{ author }}{% endif %}{% endfor %}</p>
  <p class="publication-meta">{{ paper.series }} · pp. {{ paper.pages }} · <time datetime="{{ paper.date }}">2026 年 10 月 15 日上线</time></p>
  <div class="actions">
    <a class="button button-primary" href="{{ paper.url }}">在 Springer 阅读 <span aria-hidden="true">↗</span></a>
    <a class="button button-outline" href="https://doi.org/{{ paper.doi }}">DOI</a>
  </div>

  <section class="paper-section" aria-labelledby="study-heading">
    <h3 id="study-heading">研究问题与贡献</h3>
    <p>{{ paper.summary }} 我按题意清晰度、答案证据等标准逐条审核了 80 道候选题，最终保留 40 个案例中的 55 道题，覆盖事实理解、金额提取、结论归纳及法律检索线索提取。</p>
  </section>

  <section class="paper-section" aria-labelledby="result-heading">
    <h3 id="result-heading">主要实验结果</h3>
    <p>在同一批评测题上比较 Qwen3-32B 的三种问答方式。思维链与 BM25 检索增强生成的正确率相同，幻觉率相差 65.4 个百分点。</p>
    <table class="results-table">
      <caption class="sr-only">同一批 55 道题的主实验结果</caption>
      <thead><tr><th scope="col">问答方式</th><th scope="col">答案正确率</th><th scope="col">幻觉率</th></tr></thead>
      <tbody>
        <tr><th scope="row">直接提示</th><td>69.1%</td><td>0.0%</td></tr>
        <tr><th scope="row">思维链（CoT）</th><td>74.5%</td><td>81.8%</td></tr>
        <tr><th scope="row">BM25 检索增强（RAG）</th><td>74.5%</td><td>16.4%</td></tr>
      </tbody>
    </table>
    <p class="table-note">直接提示在这一设置下不要求提供法条引文。</p>
    <p>在保守引用实验中，32 份含引文的回答均可追溯到检索原文，其中 15 份通过法律适用性核查。管辖范围、适用对象和条文对结论的支持程度，都会影响引用是否成立。</p>
  </section>

  <details class="citation">
    <summary>引用信息（BibTeX）</summary>
    <pre><code>@inproceedings{duan2026auditlegalqa,
  author    = {Duan, Yuhao and Aikebaier, Aikedai and Xu, Weihao and Chen, Ruting and Xu, Yiming and Hao, Tianyong},
  title     = &#123;{{ paper.title }}&#125;,
  booktitle = {Behavioural and Social Computing},
  series    = {Lecture Notes in Computer Science},
  volume    = {17177},
  pages     = {266--280},
  year      = {2027},
  publisher = {Springer Nature Singapore},
  doi       = &#123;{{ paper.doi }}&#125;
}</code></pre>
    <p class="table-note">BESC 会议与论文上线时间为 2026 年，论文集出版年按 Springer 的引文记录列为 2027 年。</p>
  </details>
</article>
