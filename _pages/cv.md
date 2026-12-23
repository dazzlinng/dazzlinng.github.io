---
permalink: /cv/
title: 个人履历
layout: academic
description: 段宇昊的教育、科研、技术实习和荣誉，以及中英文简历。
redirect_from:
  - /resume.html
---
{% assign academic = site.data.academic %}
<header class="page-intro">
  <p class="eyebrow" lang="en">Curriculum Vitae</p>
  <h1>个人履历</h1>
  <p>华南师范大学 · 计算机科学与技术</p>
  <div class="actions">
    <a class="button button-primary" href="{{ '/assets/cv.pdf' | relative_url }}" download>中文简历 PDF <span aria-hidden="true">↓</span></a>
    <a class="button button-outline" href="{{ '/assets/cv-en.pdf' | relative_url }}" download lang="en">English CV · PDF <span aria-hidden="true">↓</span></a>
  </div>
</header>

<div class="cv-sections">
  <section aria-labelledby="education-heading">
    <h2 id="education-heading">教育与科研</h2>
    <div class="cv-entry">
      <p class="row-meta">2023.09–2027.06（预计）</p>
      <h3>华南师范大学计算机学院</h3>
      <p>计算机科学与技术本科生。在<a href="{{ academic.group.advisor_url }}">郝天永教授</a>指导下，于<a href="{{ academic.group.lab_url }}">文本分析与挖掘实验室</a>开展研究。</p>
    </div>
    <div class="cv-entry">
      <p class="row-meta">2026.10 · BESC 2026</p>
      <h3><a href="{{ '/publications/#audit-legal-qa' | relative_url }}">AuditLegalQA · 第一作者</a></h3>
      <p>公共部门审计问答的评测集构建、对照实验与引用适用性分析。</p>
    </div>
  </section>
  <section aria-labelledby="work-heading">
    <h2 id="work-heading">工程实践</h2>
    <div class="cv-entry">
      <p class="row-meta">2026.04–2026.09</p>
      <h3>汇丰环球 · 技术实习生</h3>
      <p>参与 Python 风控报表平台开发，实现数据范围校验、任务缓存与集中日志，补充回归测试。</p>
    </div>
    <div class="cv-entry">
      <p class="row-meta">2025.07</p>
      <h3>伟创电气 · 机器人研发助理实习生</h3>
      <p>核对样机物料与设备记录，跟进设备维护及研发文档整理。</p>
    </div>
  </section>
  <section aria-labelledby="honors-heading">
    <h2 id="honors-heading">荣誉与语言</h2>
    <ul class="findings">
      <li>全国大学生数学建模竞赛广东省二等奖（2024）</li>
      <li>华南师范大学本科生优秀学生奖学金（体育类单项，2024–2025）</li>
      <li>Oxford Prospects Programmes STEM 暑期课程 A−（Excellent）</li>
      <li>IELTS 7.5，CET-6 535</li>
    </ul>
  </section>
</div>
