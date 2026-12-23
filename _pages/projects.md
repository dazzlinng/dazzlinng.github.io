---
permalink: /projects/
title: 研究项目
layout: academic
description: 段宇昊的研究与建模项目，涵盖药典知识抽取、检索增强问答、火星栖息地系统建模与数学建模竞赛。
---
<header class="page-intro">
  <p class="eyebrow" lang="en">Research &amp; Modeling</p>
  <h1>研究项目</h1>
  <p>领域文档解析与问答，以及用数值模型分析复杂系统的实践。</p>
</header>

<div class="project-list">
  {% for project in site.data.academic.projects %}
  <article class="project-entry" id="{{ project.id }}" aria-labelledby="{{ project.id }}-title">
    <div class="project-entry-meta">
      <p class="row-meta">{{ project.date }}</p>
      <p>{{ project.category }}</p>
    </div>
    <div>
      <h2 id="{{ project.id }}-title">{{ project.title }}</h2>
      <p class="project-partner">{% if project.partner_url %}<a href="{{ project.partner_url }}">{{ project.partner }}</a>{% else %}{{ project.partner }}{% endif %}</p>
      <ul class="findings">
        {% for detail in project.details %}
        <li>{{ detail }}</li>
        {% endfor %}
      </ul>
      <ul class="method-list" aria-label="方法与工具">
        {% for method in project.methods %}
        <li>{{ method }}</li>
        {% endfor %}
      </ul>
    </div>
  </article>
  {% endfor %}
</div>
