---
layout: post
lang: en
author: HM
tags: []
date: 2026-12-10T06:00:00+02:00
last_modified_at: 2026-12-10T06:00:00+02:00
headline: "Human is firmly in the loop for now since AI can't decide (at least yet)"
title: "A human is in the loop on every AI decision that carries consequences"
meta_description: "90% of the companies that use AI keep a person in charge of decisions. Only 2% have automated fully. Humans are steadily part of the loop, at least for now."
excerpt: >
  An agent can take a task end to end, write the software it runs on and test the result. A decision that moves money, commits to a purchase or affects someone's job is still made by a person. The EU AI Act puts the tools used in hiring and in managing workers in its high-risk tier.
reading_time: 4.5
cta_btn: Map which decisions a person makes
cta-header: "Start a conversation."
cta_teaser: (Or did the article provoke an opinion?)
hero_image: &hero "/assets/img/posts/exec-woman-keying-ipad-office_1600x900.avif"
hero_image_alt: &hero_alt Executive (woman) keying on iPad in office setting
hero_image_subtext: Every decision the company makes still has a human behind it.
meta_og_image: *hero
meta_og_image_alt: *hero_alt
list_image: *hero
list_image_alt: *hero_alt
lang_vers: /articles/ai-strategy/ihminen-pysyy-paatoksissa-mukana-koska-tekoaly-ei-osaa-paattaa-ainakaan-viela/
highlighted: true
published: true
visible: true
sitemap: true
---

## A person still decides

A customer waits for a refund. A supplier waits for a payment. An employee waits for an answer.

An agent can analyse a broken invoicing flow, re-write the code it runs on, test the result and ship it for testing. The decision whether it reaches production use still in most cases requires a person.

An agent can help with scanning through recruitment candidates' CVs, or in deciding whether a customer's message is about them leaving a feedback or filing a complaint. Later on, it just might surface that either the candidate or the customer wants to know how a decision affecting them was reached. 

The European Commission asked the companies in its survey who decides when AI is in use. Most of the answers came back in four arrangements:
<ul class="common-list">
<li><strong>52%</strong> have the AI suggest and a person decide.</li>
<li><strong>38%</strong> human decides (with no AI involved at all).</li>
<li><strong>7%</strong> let the AI decide, and a person reviews it.</li>
<li><strong>2%</strong> let the AI decide fully automatically, with no human review.</li>
</ul>

In other words, it still in 90% of the cases, where a person ultimately decides.

Almost half of the surveyed companies use AI or automated systems for customer service and client relations.<sup><a href="#sources" class="js-scroll-trigger">1</a></sup>

> A customer who asked for a refund and got a "thank you!" as reply with a smiley on top will definitely be in touch again, but this time even more dissatisfied. The mistake is lost trust on both sides, but also hours spent. Companies understandably play it safe by keeping a human in the loop.

The company needs clear boundaries on what agents and other AI automations may do and what only a person may decide. Everyone in the company has to know these boundaries. In case the practice does not hold from one part of the business to the next, the company will have some difficult explaining to do when someone asks about how their decision making functions.

An AI system can put the options in front of the reviewer and recommend one. But it cannot carry the consequence of the choice.

## Decisions that keep a person in charge

For example the following kinds of decisions carry a consequence the company cannot take back.

- **Financial decisions.** Actual money leaves the account.
- **Purchase decisions.** A purchase commits the company to a supplier, with a price and a delivery date.
- **Staff decisions.** A person's livelihood is on the line. The law is explicitly interested on this one.

Every decision needs a person today, because the tools cannot reliably make one. The challenge with contemporary LLMs at this time is they do not have good judgement. When given financial freedom (in addition to many other freedoms), an AI can end up doing strange things, like the <a target="_blank" href="https://andonlabs.com/blog/ai-cafe-stockholm">AI driven Coffee house experiment</a> in Stockholm proves. In the experiment the AI named "Mona" ordered 120 eggs during the first week even though the coffee shop did not even have a stove.

## Trust is at stake

Example scenario: In customer service, an agent reads a message, works out what the customer wants, and sorts it into a refund or a piece of feedback.

The text can read cleanly, but the intent can be gotten entirely wrong. A complaint and a request to refund written in a pleasant tone can be read like a praise. An objective, critical evaluation might still not mean the customer is dissatisfied or in need of a refund.

The cost of the wrong call has a consequence on the customer, and on the trust the company is trying to build. A customer who asked for a refund and got a "thank you!" as reply with a smiley on top will definitely be in touch again, but this time even more dissatisfied. The mistake is lost trust on both sides, but also hours spent. Companies understandably play it safe by keeping a human in the loop.

## Staff decisions & law

The AI Act puts AI tools for employment and for managing workers in its high-risk tier. The Commission's own example is CV categorising software for recruitment.<sup><a href="#sources" class="js-scroll-trigger">2</a></sup> The obligations for high-risk systems in these areas start on 2 December 2027. They include human oversight of the system at work and logging of activity for traceability.

Staff related decisions are, nonetheless, in transition. For now companies have limited usage of staff related AI tools, but the adoption numbers are most likely to increase as technology matures.

The current and planned uses of AI and automated systems include monitoring of performance and productivity at 36%, recruitment and candidate screening at 11% and HR decisions at 9%.<sup><a href="#sources" class="js-scroll-trigger">1</a></sup> Employers in the survey have limited trust in AI or algorithmic management for workforce decisions:
<ul class="common-list">
<li><strong>49%</strong> do not trust AI or algorithmic management for workforce decisions.</li>
<li><strong>41%</strong> tend to trust it.</li>
<li><strong>3%</strong> fully trust it.</li>
<li><strong>7%</strong> gave no answer.</li>
</ul>

Companies will most likely move more and more towards AI driven decision-making. Those who already have a clear way of keeping a log of past decisions, whether a human or a machine made them, is better equipped for the future.

## Decision-making models

Recently, a new class of LLMs (Large Language Models) have emerged called **decision-making models**. Instead of producing "text-for-text" as the mainstream LLMs currently do, a decision-making model produces a probability for a question you ask from the model, with the accompanied material for the model to analyze. The output probability is a number between a zero and a one (0..1), which effectively allows to make a business decision.

Mainstream text-for-text LLMs can, in a way, do the same, but the result is less deterministic, and therefore less reliable.

The decision-making models may very well change the way AI judgement works, and lead the way to a more effective AI automation in the near future.

## Sources {#sources}

<ol class="source-list">
  <li id="source-1"><a href="https://employment-social-affairs.ec.europa.eu/document/download/65dc0ab3-eb08-40d9-8383-d81d69c1794f_en" target="_blank" rel="noopener" title="Flash Eurobarometer 578 at European Commission (opens in new tab)">Flash Eurobarometer 578 at European Commission, October 2026</a></li>
  <li id="source-2"><a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" target="_blank" rel="noopener" title="AI Act at European Commission (opens in new tab)">AI Act at European Commission, November 2026</a></li>
</ol>

Our [AI Consulting engagement]({% link en/services/ai-consulting.md %}) helps to understand how AI can be used to drive decision-making in the company, where not to use AI, and how to make sure you're decision-making is future-proof.
