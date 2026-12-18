---
layout: page
navtype: absolute
lang: fi
isNewsLetterPage: true
title: "StrongPoint Consultingin tekoälyuutiskirje: Näkemyksiä"
meta_description: "Näkemyksiä tekoälystrategiasta, AI-käytännöistä ja muutoksen johtamisesta."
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
      Uutiskirje sisältää oppeja tekoälystä asiakastyössä, mikä toimii, mikä ei,
      ja missä yritykset yleensä kompuroivat.
    </p>

    <p class="newsletter-archive-link">
      <a class="content-link" href="{{ newsletterText.archive-url }}">{{ newsletterText.archive-link }}</a>
    </p>


    <h2>Aihealueet</h2>
    <ul class="success-list">
      <li><strong>Tekoälystrategia:</strong> tekoälyn tarkastelu strategisella tasolla osana yrityksen liiketoimintastrategiaa.</li>
      <li><strong>Hallinta:</strong> käytännön päätökset ja käyttösäännöt tekoälylle yrityksissä.</li>
      <li><strong>Johtaminen:</strong> tekoälymuutoksen johtaminen, ja johtamisen muutos tekoälyn myötä.</li>
    </ul>

    <h2>Frekvenssi</h2>
    <p>
      Kerran - pari kuussa.
    </p>

    <h2>Asiapainotteista sisältöä</h2>
    <p>
      .. ja vähemmän palveluiden myymistä.
    </p>

    <div id="permanentNewsletterOrderForm">
      <h2>Tilaa uutiskirje!</h2>

      {% include newsletter-subscribe.html lang=page.lang id="newsletter-page" always=true %}
    </div>
  </div>
</section>
