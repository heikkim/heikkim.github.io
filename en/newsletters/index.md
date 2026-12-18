---
layout: page
navtype: absolute
lang: en
title: "Past newsletters"
meta_description: "Every issue of the StrongPoint Consulting newsletter, in one place."
lang_vers: /newsletter.html
# The page has the subscription form of its own, so the footer keeps its
# hands off the form here.
isNewsLetterPage: true
---
{% assign curlang = site.languages | where: "code", page.lang | first %}
{% assign newslettersText = site.data.sitetext.en.newsletters %}
{% if curlang.locale and curlang.locale != "" and curlang.locale != nil %}
  {% assign newslettersText = site.data.sitetext[curlang.locale].newsletters %}
{% endif %}
{% assign newsletterText = site.data.sitetext.en.newsletter %}
{% if curlang.locale and curlang.locale != "" and curlang.locale != nil %}
  {% assign newsletterText = site.data.sitetext[curlang.locale].newsletter %}
{% endif %}

<section class="content-narrow mx-auto page-hero">
  <div class="prose-simple">
    <h1>{{ newslettersText.title }}</h1>
    <p class="excerpt">{{ newslettersText.text }}</p>
  </div>

  {% include newsletters-list.html lang=page.lang %}
</section>

<section class="content-narrow mx-auto js-newsletter-block" id="newsletter-subscribe">
  <div class="prose-simple">
    <p>{{ newsletterText.text }}</p>
    {% include newsletter-subscribe.html lang=page.lang id="newsletter-list-page" %}
  </div>
</section>

{% comment %}
  A subscriber gets no subscription box, and it must not be visible even for a
  moment. The box is hidden right after it, before the page is painted. The
  cookie script is in the head, so the check can be made here.
{% endcomment %}
<script>
  if (spc_cookieNewsletterSubscribed()) {
    var subscribeBlocks = document.querySelectorAll(".js-newsletter-block");
    for (var i = 0; i < subscribeBlocks.length; i++) {
      subscribeBlocks[i].classList.add("d-none");
    }
  }
</script>
