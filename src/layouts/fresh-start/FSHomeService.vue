<template>
  <FSPageLayout>
    <main class="home-detail">
      <section class="home-detail-hero">
        <div class="home-detail-hero-inner">
          <div class="home-detail-copy">
            <router-link class="home-detail-back" to="/freshstart">← Back to home</router-link>
            <p class="home-detail-eyebrow">Care for your space</p>
            <h1>{{ content.title }} <em>{{ content.accent }}</em></h1>
            <p>{{ content.intro }}</p>
            <router-link class="home-detail-button" to="/freshstart/contact">Talk about your project <span aria-hidden="true">↗</span></router-link>
          </div>
          <img class="home-detail-hero-image" :src="heroImage.src" :alt="heroImage.alt || content.imageDescriptions[0].title" />
        </div>
      </section>

      <section class="home-detail-section" :class="{ 'roof-options-section': service === 'roof-gutter-maintenance' }" aria-labelledby="options-heading">
        <div class="home-detail-heading">
          <div>
            <p class="home-detail-eyebrow">A little care goes a long way</p>
            <h2 id="options-heading">Let’s make a plan <em>for your home.</em></h2>
          </div>
          <p>{{ content.overview }}</p>
        </div>
        <div class="home-detail-options">
          <article v-for="(option, index) in content.options" :key="option.title">
            <span>0{{ index + 1 }}</span>
            <h3>{{ option.title }}</h3>
            <p>{{ option.text }}</p>
          </article>
        </div>
        <div class="home-detail-preparation">
          <h3>Helpful details to share</h3>
          <p>{{ content.preparation }}</p>
        </div>
      </section>

      <section v-if="content.featureImage" class="home-detail-section home-detail-feature" aria-labelledby="painting-feature-heading">
        <div>
          <p class="home-detail-eyebrow">A fresh perspective</p>
          <h2 id="painting-feature-heading">Care for the outside <em>of your home.</em></h2>
          <p>Whether you’re thinking about a full exterior refresh or a smaller update, we can talk through the surfaces, preparation, and finish that fit your home.</p>
          <router-link class="home-detail-button" to="/freshstart/contact">Get Started <span aria-hidden="true">↗</span></router-link>
        </div>
        <img :src="content.featureImage.src" alt="A home receiving exterior painting" loading="lazy" />
      </section>

      <section class="home-detail-gallery-section" aria-labelledby="gallery-heading">
        <div class="home-detail-section">
          <div class="home-detail-heading">
            <div>
              <p class="home-detail-eyebrow">A little inspiration</p>
              <h2 id="gallery-heading">Ideas for <em>your space.</em></h2>
            </div>
            <p>See how your home can look with professional care. These images are for inspiration.</p>
          </div>
          <div v-if="content.comparisons" class="home-detail-gallery home-detail-comparisons">
            <figure v-for="image in content.comparisons" :key="image.source">
              <img :src="image.src" :alt="image.text" loading="lazy" />
              <figcaption>
                <h3>{{ image.title }}</h3>
                <p>{{ image.text }}</p>
              </figcaption>
            </figure>
          </div>
          <div v-else class="home-detail-gallery">
            <figure v-for="(image, index) in content.gallery" :key="image.source">
              <img :src="image.src" :alt="content.imageDescriptions[index].title" loading="lazy" />
              <figcaption>
                <h3>{{ content.imageDescriptions[index].title }}</h3>
                <p>{{ content.imageDescriptions[index].text }}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="home-detail-section">
        <div class="home-detail-cta">
          <div>
            <p class="home-detail-eyebrow">We’re here to help</p>
            <h2>Tell us what <em>you have in mind.</em></h2>
            <p>Availability, project scope, materials, and pricing are discussed individually.</p>
          </div>
          <router-link class="home-detail-button" to="/freshstart/contact">Get in touch <span aria-hidden="true">↗</span></router-link>
        </div>
      </section>
    </main>
  </FSPageLayout>
</template>

<script setup>
import { computed } from "vue";
import FSPageLayout from "./FSPageLayout.vue";
import { homeServices } from "./homeServiceContent.js";

const props = defineProps({
  service: { type: String, required: true },
});

const content = computed(() => homeServices[props.service]);
const heroImage = computed(() => content.value.heroImage || content.value.gallery[0]);
</script>

<style scoped>
.home-detail { color: #21384a; }
.home-detail-hero { padding: 48px 28px 60px; background: #edf3f7; }
.home-detail-hero-inner { display: grid; grid-template-columns: 1fr 0.9fr; gap: 60px; align-items: center; max-width: 1084px; margin: auto; }
.home-detail-back { display: inline-block; margin-bottom: 32px; color: #315f7e; font-size: 12px; font-weight: 700; }
.home-detail-eyebrow { margin: 0 0 14px; color: #3e78a0; font-size: 11px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; }
.home-detail h1, .home-detail h2, .home-detail h3 { font-family: Georgia, "Times New Roman", serif; font-weight: 400; }
.home-detail h1 { margin: 0; font-size: clamp(42px, 5vw, 62px); letter-spacing: -2px; line-height: 1.05; }
.home-detail h1 em, .home-detail h2 em { color: #3e78a0; }
.home-detail-copy > p:not(.home-detail-eyebrow) { max-width: 520px; margin: 20px 0 25px; color: #526a79; font-size: 15px; line-height: 1.8; }
.home-detail-hero-image { width: 100%; height: 330px; object-fit: cover; border-radius: 6px; }
.home-detail-button { display: inline-block; padding: 14px 20px; background: #315f7e; color: white !important; font-size: 13px; font-weight: 700; }
.home-detail-button:hover { background: #234b67; }
.home-detail-section { max-width: 1140px; margin: auto; padding: 76px 28px; }
.home-detail-heading { display: grid; grid-template-columns: 1fr 0.8fr; align-items: end; gap: 48px; }
.home-detail h2 { margin: 0; font-size: clamp(34px, 4vw, 48px); letter-spacing: -1.5px; line-height: 1.12; }
.home-detail-heading > p, .home-detail-options p, .home-detail-preparation p, .home-detail-cta > div > p:last-child { margin: 0; color: #526a79; font-size: 14px; line-height: 1.8; }
.home-detail-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 36px; }
.home-detail-options article { padding: 26px; border: 1px solid #d5e4ed; border-top: 4px solid #3e78a0; background: #f7fafc; }
.home-detail-options span { color: #3e78a0; font-size: 12px; font-weight: 700; }
.home-detail h3 { margin: 16px 0 10px; font-size: 22px; }
.home-detail-preparation { margin-top: 30px; padding: 24px 28px; border-left: 4px solid #a8c9e0; background: #edf3f7; }
.home-detail-preparation h3 { margin-top: 0; }
.roof-options-section { padding-top: calc(76px + 3rem); padding-bottom: calc(76px + 3rem); }
.roof-options-section .home-detail-options article {
  border: 2px solid transparent;
  border-top-width: 4px;
  border-radius: 8px;
  background: linear-gradient(#fff, #fff) padding-box, linear-gradient(135deg, #3e78a0, #8cbfbb, #c9ab71) border-box;
}
.roof-options-section .home-detail-preparation { background: transparent; }
.home-detail-feature { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; padding-top: 0; }
.home-detail-feature > div > p:not(.home-detail-eyebrow) { margin: 20px 0 24px; color: #526a79; font-size: 14px; line-height: 1.8; }
.home-detail-feature img { width: 100%; height: 320px; object-fit: cover; border-radius: 6px; }
.home-detail-gallery-section { background: #eaf2f7; }
.home-detail-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 36px; }
.home-detail-gallery figure { min-width: 0; margin: 0; background: #fff; }
.home-detail-gallery img { display: block; width: 100%; height: 220px; object-fit: cover; }
.home-detail-comparisons { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.home-detail-comparisons img { height: auto; object-fit: contain; }
.home-detail-gallery figcaption { display: flex; flex-direction: column; gap: 7px; padding: 15px 18px; }
.home-detail-gallery figcaption h3 { margin: 0; font-size: 18px; }
.home-detail-gallery figcaption p { margin: 0; color: #526a79; font-size: 13px; line-height: 1.6; }
.home-detail-cta { display: flex; align-items: end; justify-content: space-between; gap: 30px; padding: 38px; background: #edf3f7; }
.home-detail-cta h2 { margin-bottom: 16px; }
.home-detail-cta .home-detail-button { flex-shrink: 0; }
@media (max-width: 700px) {
  .home-detail-hero { padding: 38px 24px 48px; }
  .home-detail-hero-inner, .home-detail-heading, .home-detail-options, .home-detail-feature { grid-template-columns: 1fr; gap: 22px; }
  .home-detail-hero-image { height: 250px; }
  .home-detail-section { padding: 56px 24px; }
  .roof-options-section { padding-top: calc(56px + 3rem); padding-bottom: calc(56px + 3rem); }
  .home-detail-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .home-detail-gallery img { height: 165px; }
  .home-detail-comparisons { grid-template-columns: 1fr; }
  .home-detail-comparisons img { height: auto; }
  .home-detail-cta { align-items: flex-start; flex-direction: column; padding: 28px; }
}
@media (max-width: 420px) {
  .home-detail-gallery { grid-template-columns: 1fr; }
  .home-detail-gallery img { height: 210px; }
  .home-detail-comparisons img { height: auto; }
}
</style>
