<template>
  <FSServiceDetail eyebrow="Moving day support" title="Unloading and" accent="settling in." intro="Bring your belongings into your new space with a plan for where everything belongs." art-number="03" art-title="Welcome home" art-caption="A helping hand at your destination">
    <section class="detail-section">
      <p class="detail-eyebrow">At your new home</p>
      <h2>Take the next step with confidence.</h2>
      <p>Tell us about your destination and the support you need. Sharing access and placement details in advance helps everyone prepare for unloading day.</p>
      <div class="detail-grid">
        <article class="detail-card"><span>01</span><h3>Prepare for arrival</h3><p>Share parking information, stairs, elevators, and any building access requirements.</p></article>
        <article class="detail-card"><span>02</span><h3>Unload with a plan</h3><p>Identify large or heavy items and let the team know where boxes and furniture should go.</p></article>
        <article class="detail-card"><span>03</span><h3>Settle into your space</h3><p>Keep your first-day essentials accessible and discuss any additional help you may need in advance.</p></article>
      </div>
    </section>
    <FSMovingArticles
      heading-id="settling-reading"
      heading="Make space for what’s next."
      intro="A few simple ideas for finding your footing in a new home."
      :articles="articles"
    />
    <section class="detail-section">
      <div class="detail-cta"><h2>Ready to make yourself at home?</h2><p>Availability, placement assistance, and pricing depend on your move. Confirm the details before booking.</p><router-link class="detail-button" to="/freshstart/contact">Discuss your move ↗</router-link></div>
    </section>
  </FSServiceDetail>
</template>

<script setup>
import FSServiceDetail from "./FSServiceDetail.vue";
import FSMovingArticles from "./FSMovingArticles.vue";

const articles = [
  {
    title: "Where should everything go? Start here.",
    description: "A little planning helps boxes and furniture land in the right rooms from the start.",
    image: "https://images.unsplash.com/photo-1730154838368-c37b1fdebcf6?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Moving boxes and plants arranged in a room",
    paragraphs: [
      "Before unloading begins, decide where the largest furniture will go and make sure the paths to those rooms are clear. A simple sketch or labels on doors can help everyone know where to put things.",
      "Ask for boxes to be placed in their intended rooms, leaving walkways and exits open. It’s fine if the layout isn’t perfect yet; a little planning now means less rearranging later.",
    ],
  },
  {
    title: "Your first night doesn’t need to be perfect",
    description: "Make the first evening comfortable without trying to unpack everything at once.",
    image: "https://images.unsplash.com/photo-1771611186938-39a6b934f2f6?auto=format&fit=crop&w=800&q=80",
    imageAlt: "A cozy bedroom with a bedside lamp",
    paragraphs: [
      "Focus on the basics: a place to sleep, working bathroom supplies, a way to charge your phone, and something easy to eat. Make the beds early if you can, before the day catches up with you.",
      "Keep a box of essentials close by and give yourself permission to leave the rest for tomorrow. A comfortable first night is more useful than an entirely unpacked house.",
    ],
  },
  {
    title: "The little things to check after moving in",
    description: "Find the essentials, check your utilities, and make a manageable plan for unpacking.",
    image: "https://images.unsplash.com/photo-1676311396794-f14881e9daaa?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Household tools and a tape measure on a work surface",
    paragraphs: [
      "Once you have a moment, locate the circuit breaker, water shutoff, and smoke alarms. Check that utilities are working, and follow your lease or local guidance for any inspections or safety concerns.",
      "Take note of anything damaged or missing while it’s fresh in your mind, and review the process and deadlines provided by your moving company or insurer. Then tackle unpacking one room at a time.",
    ],
  },
];
</script>
