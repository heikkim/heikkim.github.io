---
layout: page
navtype: absolute
lang: en
isNewsLetterPage: true
title: "The AI Newsletter"
meta_description: "Occasional notes on AI strategy, governance and leading the change. No sales pitches, no weekly noise."
---
{% assign curlang = site.languages | where: "code", page.lang | first %}
{% assign newsletterText = site.data.sitetext.newsletter %}
{% if curlang.locale and curlang.locale != "" and curlang.locale != nil %}
  {% assign newsletterText = site.data.sitetext[curlang.locale].newsletter %}
{% endif %}

<section class="content-narrow mx-auto page-hero">
  <div class="prose-simple">
    <h1>{{ newsletterText.title }}</h1>
    <p>
      The newsletter is a record of learnings about AI in client work. What worked, what did not, and where
      companies usually get stuck.
    </p>

    <p class="newsletter-archive-link">
      <a class="content-link" href="{{ newsletterText.archive-url }}">{{ newsletterText.archive-link }}</a>
    </p>

    <h2>Topics</h2>
    <ul class="success-list">
      <li><strong>AI strategy:</strong> defining strategic goals for AI utilisation, as part of the overall business strategy of the company.</li>
      <li><strong>Governance:</strong> practical decisions and practical rules concerning AI use.</li>
      <li><strong>Leadership:</strong> leading the AI transformation in the company, and change in leadership in the AI age.</li>
    </ul>

    <h2>Frequency</h2>
    <p>
      Once or twice a month.
    </p>

    <h2>Focus is on what matters</h2>
    <p>
      .. and less on sales pitches.
    </p>

    <h2>Subscribe today!</h2>

    {% include newsletter-subscribe.html lang=page.lang id="newsletter-page" always=true %}
  </div>
</section>
