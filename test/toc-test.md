---
title: This page shows a ToC
layout: frontpage
nav_exclude: true
---

## Introduction to Quantum Computing for Business

This free book contains everything you should know about quantum
computers, without going into tedious technical details. It answers questions such as:

- What are the  applications of quantum computers and quantum networks?

- How long will it take before quantum computing becomes competetive?

- What are the consequences for cybersecurity?

- How can an organisation effectively prepare? 

- What is the status of today's hardware?
<br>
<br>
<center>
<a href="{{ site.baseurl }}/part1/chapter_1"><button class="btn fs-6">Start reading</button></a>
</center>
<br>

## Table of contents
<nav>
  {% if site.just_the_docs.collections %}
    {% assign collections_size = site.just_the_docs.collections | size %}
    {% for collection_entry in site.just_the_docs.collections %}
      {% assign collection_key = collection_entry[0] %}
      {% assign collection_value = collection_entry[1] %}
      {% assign collection = site[collection_key] %}
      {% if collection_value.nav_exclude != true %}
        {% if collections_size > 1 or pages_top_size > 0 %}
          {% if collection_value.nav_fold == true %}
            <ul class="nav-list nav-category-list">
              <li class="nav-list-item">
                {%- if collection.size > 0 -%}
                <button class="nav-list-expander btn-reset" aria-label="Toggle collection {{ collection_value.name }}" aria-pressed="false">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use xlink:href="#svg-arrow-right"></use></svg>
                </button>
                {%- endif -%}
                <div class="nav-category">{{ collection_value.name }}</div>
                {% include components/nav/pages.html pages=collection %}
              </li>
            </ul>
          {% else %}
            <div class="nav-category">{{ collection_value.name }}</div>
            {% include components/nav/pages.html pages=collection %}
          {% endif %}
        {% else %}
          {% include components/nav/pages.html pages=collection %}
        {% endif %}
      {% endif %}
    {% endfor %}
  {% endif %}
  </nav>