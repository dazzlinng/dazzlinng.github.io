---
permalink: /
title: 段宇昊
layout: academic
description: 段宇昊（Yuhao Duan）的学术主页，关注大模型可靠性评测、检索增强生成与领域问答。
---
{% assign academic = site.data.academic %}
{% assign paper = academic.publication %}

<section class="hero" id="about" aria-labelledby="home-name">
  <div class="hero-copy">
    <p class="eyebrow">华南师范大学 · 计算机学院</p>
    <h1 id="home-name">段宇昊 <span lang="en">Yuhao Duan</span></h1>
    <p class="hero-lead">大模型可靠性评测、检索增强生成与领域问答</p>
    <p class="hero-bio">我是华南师范大学计算机科学与技术专业本科生，在<a href="{{ academic.group.advisor_url }}">郝天永教授</a>指导下，于<a href="{{ academic.group.lab_url }}">文本分析与挖掘实验室</a>开展研究。我关注模型能否找到相关证据，以及这些证据能否支撑它给出的答案。</p>
    <div class="actions">
      <a class="button button-primary" href="{{ '/publications/' | relative_url }}">查看论文 <span aria-hidden="true">→</span></a>
      <a class="button button-outline" href="{{ '/cv/' | relative_url }}">个人履历</a>
    </div>
  </div>
  <figure class="hero-portrait">
    <img src="{{ '/images/profile.png' | relative_url }}" width="1280" height="1817" alt="段宇昊">
    <figcaption><span lang="en">South China Normal University</span><span>中国广州</span></figcaption>
  </figure>
</section>

<section class="feature" id="news" aria-labelledby="featured-title">
  <div class="feature-main">
    <p class="eyebrow"><time datetime="{{ paper.date }}">2026.10</time><span aria-hidden="true"> / </span>{{ paper.venue }} · 第一作者</p>
    <h2 id="featured-title" lang="en"><a href="{{ '/publications/#audit-legal-qa' | relative_url }}">AuditLegalQA</a></h2>
    <p>{{ paper.summary }}</p>
    <a class="text-link" href="{{ paper.url }}">Springer 论文原文 <span aria-hidden="true">↗</span></a>
  </div>
  <dl class="paper-stats" aria-label="论文评测规模">
    {% for item in paper.scope %}
      <div><dt>{{ item.label }}</dt><dd>{{ item.value }}</dd></div>
    {% endfor %}
  </dl>
</section>

<section class="home-section" id="research-focus" aria-labelledby="project-heading">
  <div class="section-heading">
    <h2 id="project-heading">研究项目</h2>
    <a class="text-link" href="{{ '/projects/' | relative_url }}">全部项目 <span aria-hidden="true">→</span></a>
  </div>
  <div class="project-grid" id="projects">
    {% for project in academic.projects %}
      <article class="project-card">
        <p class="eyebrow">{{ project.category }}</p>
        <h3><a href="{{ '/projects/' | relative_url }}#{{ project.id }}">{{ project.title }}</a></h3>
        <p>{{ project.summary }}</p>
      </article>
    {% endfor %}
  </div>
</section>

<section class="home-section profile-section" id="resume" aria-labelledby="experience-heading">
  <div class="section-heading">
    <h2 id="experience-heading">经历与荣誉</h2>
    <a class="text-link" href="{{ '/cv/' | relative_url }}">完整履历 <span aria-hidden="true">→</span></a>
  </div>
  <div class="experience-list" id="skills">
    <div><p class="row-meta">2026.04–09</p><p><strong>汇丰环球 · 技术实习生</strong> <span>Python 风控报表平台</span></p></div>
    <div><p class="row-meta">2025.08</p><p><strong>Oxford Prospects Programmes</strong> <span>STEM 暑期课程 A−（Excellent）</span></p></div>
    <div><p class="row-meta">2024.09</p><p><strong>全国大学生数学建模竞赛</strong> <span>广东省二等奖</span></p></div>
  </div>
</section>
