<template>
  <FSServiceDetail eyebrow="Moving day support" title="Packing help for" accent="a fresh start." intro="A little preparation can make moving day feel much more manageable. Tell us what you need packed and make a plan that fits your home." art-number="01" art-title="Pack with care" art-caption="Thoughtful preparation for your move">
    <section class="detail-section">
      <p class="detail-eyebrow">Getting ready</p>
      <h2>Make room for a smoother move.</h2>
      <p>Whether you need a hand with a few rooms or more of your home, start by sharing what needs to be packed and how much you have already prepared. We can discuss the scope, timing, and supplies before moving day.</p>
      <div class="detail-grid">
        <article class="detail-card"><span>01</span><h3>Plan the details</h3><p>Share your moving date, the rooms involved, and any items that need extra attention.</p></article>
        <article class="detail-card"><span>02</span><h3>Prepare your belongings</h3><p>Discuss boxes, packing materials, labeling, and which items you would like help preparing.</p></article>
        <article class="detail-card"><span>03</span><h3>Get ready for pickup</h3><p>Keep essentials and important documents with you, and identify boxes you will need first at your new home.</p></article>
      </div>
    </section>
    <FSMovingArticles
      heading-id="packing-reading"
      heading="A little less to figure out later."
      intro="Practical ideas to help you pack for the move and the first few days after it."
      :articles="articles"
    />
    <section class="detail-section">
      <div class="detail-cta"><h2>Let’s talk about your packing plan.</h2><p>Service availability, materials, special items, and pricing are confirmed individually.</p><router-link class="detail-button" to="/freshstart/get-started">Plan your move ↗</router-link></div>
    </section>
  </FSServiceDetail>
</template>

<script setup>
import FSServiceDetail from "./FSServiceDetail.vue";
import FSMovingArticles from "./FSMovingArticles.vue";

const articles = [
  {
    title: "The things people often forget to pack",
    description: "A quick check for the small essentials and hidden spaces that are easy to overlook.",
    image: "https://images.unsplash.com/photo-1714647211902-bb711d643a17?auto=format&fit=crop&w=800&q=80",
    imageAlt: "A woman packing boxes in a living room",
    paragraphs: [
      "The easy-to-miss things are often hiding in plain sight: chargers behind furniture, items in the dishwasher, outdoor tools, spare keys, and belongings in storage spaces. Walk through each room one last time, including closets, cabinets, and the garage.",
      "Keep medications, important documents, keys, and anything you need immediately with you rather than in the moving truck. Check with your moving provider about items they cannot transport, such as hazardous materials.",
    ],
  },
  {
    title: "What does it cost to start living in a new home?",
    description: "Look beyond moving day and plan for the little expenses that come with settling in.",
    image: "https://images.unsplash.com/photo-1709080381729-965c62ab0471?auto=format&fit=crop&w=800&q=80",
    imageAlt: "A small model house beside stacks of coins",
    paragraphs: [
      "The move itself is only one part of the picture. Your first few weeks may also include utility deposits or connection fees, internet setup, cleaning supplies, groceries, and small household necessities.",
      "Make a list of expected one-time expenses and compare quotes where you can. Set aside a cushion for surprises, and check your lease or purchase documents for any fees or deposits that apply to you.",
    ],
  },
  {
    title: "The box you’ll be glad you packed last",
    description: "Keep the first-night necessities close at hand with one easy-to-find box.",
    image: "https://images.unsplash.com/photo-1605616008746-5e6cc857a72a?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Household items packed in a cardboard box",
    paragraphs: [
      "Put together an essentials box for your first night: toilet paper, hand soap, towels, bedding, chargers, basic toiletries, and a change of clothes. Add pet supplies, medications, or children’s comfort items if needed.",
      "Label it clearly on more than one side and keep it easy to reach. A separate small toolkit and a few cleaning supplies can make the first day feel a lot less hectic.",
    ],
  },
];
</script>
