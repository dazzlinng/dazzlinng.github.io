---
permalink: /
title: 段宇昊
layout: academic
---
{% assign academic = site.data.academic %}
{% assign paper = academic.publication %}

<section id="about">
  <h2>个人简介</h2>
  <p>我在华南师范大学攻读计算机科学与技术学士学位，师从<a href="{{ academic.group.advisor_url }}">{{ academic.group.advisor }}</a>，在<a href="{{ academic.group.lab_url }}">{{ academic.group.lab }}</a>研究<strong>检索增强生成</strong>与<strong>大语言模型可靠性评测</strong>。</p>
  <p id="research-focus">我关心模型给出的证据能否支撑结论。例如，一条真实的法规可能并不适用于当前审计案例。为此，我和团队分别评估答案是否正确、引用是否恰当。</p>
</section>

<section id="publications">
  <h2 id="news">论文发表</h2>
  <article id="audit-legal-qa">
    <h3 lang="en"><a href="{{ paper.url }}">{{ paper.title }}</a></h3>
    <p class="authors" lang="en">{% for author in paper.authors %}{% unless forloop.first %}, {% endunless %}{% if forloop.first %}<strong>{{ author }}</strong>{% else %}{{ author }}{% endif %}{% endfor %}</p>
    <p class="venue"><strong>{{ paper.venue }}</strong> · {{ paper.series }}, pp. {{ paper.pages }} · 第一作者</p>
    <p>我们从 296 个公开案例和 2,447 条法规及相关材料中构建审计问答评测集。我审核了 80 道候选题，保留 55 道。思维链与检索增强生成的答案正确率同为 74.5%，幻觉率却分别为 81.8% 和 16.4%。</p>
    <div class="resources">
      <a href="{{ paper.url }}">Springer</a>
      <a href="https://doi.org/{{ paper.doi }}">DOI</a>
      <a href="{{ paper.code }}">代码与数据</a>
      <details>
        <summary>实验结果</summary>
        <div class="supplement">
          <table>
            <caption>Qwen3-32B 在 55 道评测题上的表现</caption>
            <thead><tr><th scope="col">方法</th><th scope="col">答案正确率</th><th scope="col">幻觉率</th></tr></thead>
            <tbody>
              {% for result in paper.results %}
              <tr><th scope="row">{{ result.method }}</th><td>{{ result.accuracy }}%</td><td>{{ result.hallucination }}%</td></tr>
              {% endfor %}
            </tbody>
          </table>
          <p>直接提示不要求引用法条。在另一组保守引用实验中，32 份含引文的回答都能追溯到真实来源，其中仅 15 份通过法律适用性核查。</p>
        </div>
      </details>
      <details>
        <summary>BibTeX</summary>
        <div class="supplement">
          <pre><code>@inproceedings{duan2026auditlegalqa,
  author    = {Duan, Yuhao and Aikebaier, Aikedai and Xu, Weihao and Chen, Ruting and Xu, Yiming and Hao, Tianyong},
  title     = &#123;&#123;{{ paper.title }}&#125;&#125;,
  booktitle = {Behavioural and Social Computing},
  series    = {Lecture Notes in Computer Science},
  volume    = {17177},
  pages     = {266--280},
  year      = {2027},
  publisher = {Springer, Singapore},
  doi       = &#123;{{ paper.doi }}&#125;
}</code></pre>
          <p>论文于 2026 年 10 月在线发表，Springer 的正式引文使用论文集出版年份 2027。</p>
        </div>
      </details>
    </div>
  </article>
</section>

<section id="projects">
  <h2 id="skills">研究与项目</h2>
  {% for project in academic.projects %}
  <article id="{{ project.id }}">
    <div class="entry-heading">
      <h3>{{ project.title }}</h3>
      <span class="date">{{ project.date }}</span>
    </div>
    <p class="meta">{{ project.context }}{% if project.code %} · <a href="{{ project.code }}">项目代码</a>{% endif %}</p>
    <p>{{ project.text }}</p>
  </article>
  {% endfor %}
</section>

<section id="experience">
  <h2>实习经历</h2>
  {% for job in academic.experience %}
  <article>
    <div class="entry-heading">
      <h3>{{ job.title }}</h3>
      <span class="date">{{ job.date }}</span>
    </div>
    <p class="meta">{{ job.role }}</p>
    <p>{{ job.text }}</p>
  </article>
  {% endfor %}
</section>

<section id="honors">
  <h2>荣誉与语言</h2>
  <p>华南师范大学本科生优秀学生奖学金（体育类单项）、校优秀班长、校游泳比赛接力冠军。</p>
  <p>雅思 7.5，大学英语六级 535 分。</p>
</section>
