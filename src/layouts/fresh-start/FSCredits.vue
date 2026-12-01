<template>
  <FSPageLayout>
    <main class="credits-page">
      <header class="credits-hero">
        <div>
          <p>Photo attribution</p>
          <h1>Image credits</h1>
          <p>Thank you to the photographers whose images help illustrate these pages. Images are for inspiration and do not necessarily show our team or projects.</p>
        </div>
      </header>
      <div class="credits-content">
        <section id="home">
          <h2>Home and services pages</h2>
          <ul>
            <li v-for="image in generalCredits" :key="image.source">
              {{ image.description }}: <a :href="image.source">{{ image.author }}</a> · <a :href="image.licenseUrl">{{ image.license }}</a> · cropped
            </li>
          </ul>
        </section>
        <section v-for="group in serviceCredits" :id="group.id" :key="group.id">
          <h2>{{ group.title }}</h2>
          <ul>
            <li v-for="image in group.images" :key="image.source">
              {{ image.description }}: <a :href="image.source">{{ image.author }}</a> · <a :href="image.licenseUrl">{{ image.license }}</a><template v-if="image.cropped"> · cropped</template>
            </li>
          </ul>
        </section>
      </div>
    </main>
  </FSPageLayout>
</template>

<script setup>
import FSPageLayout from "./FSPageLayout.vue";
import { homeServices } from "./homeServiceContent.js";

const generalCredits = [
  { description: "Window cleaning card", author: "Dillon Wanner", source: "https://unsplash.com/photos/a-man-on-a-ladder-working-on-a-building-Geei_CUnPns", license: "Unsplash License", licenseUrl: "https://unsplash.com/license" },
  { description: "Pressure washing card", author: "ppressurewash", source: "https://www.flickr.com/photos/143920257@N08/29682794650", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { description: "Carpentry and trim card", author: "Spencer Means", source: "https://www.flickr.com/photos/hunky_punk/28540938358", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { description: "Roof and gutter card", author: "U.S. Fish and Wildlife Service", source: "https://commons.wikimedia.org/wiki/File:Cyrus_Brame_cleaning_gutters_(6086748364).jpg", license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:Cyrus_Brame_cleaning_gutters_(6086748364).jpg" },
  { description: "Services page moving crew photo", author: "Robinson Greig", source: "https://unsplash.com/photos/2-boys-in-red-shirt-sitting-on-yellow-metal-bar-HrnAxAUwle8", license: "Unsplash License", licenseUrl: "https://unsplash.com/license" },
];

const serviceCredits = Object.entries(homeServices).map(([id, service]) => {
  const images = [];
  if (service.heroImage?.source) images.push({ ...service.heroImage, description: "Banner image", cropped: true });
  if (service.featureImage?.source) images.push({ ...service.featureImage, description: "Exterior painting feature", cropped: true });
  if (service.comparisons) {
    service.comparisons.forEach(image => images.push({ ...image, description: image.title, cropped: false }));
  } else {
    service.gallery.forEach((image, index) => images.push({
      ...image,
      description: service.imageDescriptions[index].title,
      cropped: true,
    }));
  }
  return { id, title: service.title, images };
});
</script>

<style scoped>
.credits-page { color:#21384a; font-family:"Helvetica Neue",Arial,sans-serif; }
.credits-hero { padding:64px 28px; background:#edf3f7; }
.credits-hero > div, .credits-content { max-width:1028px; margin:auto; }
.credits-hero p:first-child { margin:0 0 15px; color:#3e78a0; font-size:11px; font-weight:700; letter-spacing:1.6px; text-transform:uppercase; }
h1, h2 { font-family:Georgia,"Times New Roman",serif; font-weight:400; }
h1 { margin:0; font-size:clamp(40px,5vw,58px); }
.credits-hero p:last-child { max-width:600px; margin:18px 0 0; color:#526a79; font-size:14px; line-height:1.8; }
.credits-content { padding:40px 28px 80px; }
.credits-content section { padding:24px 0; border-bottom:1px solid #dce7ed; scroll-margin-top:100px; }
.credits-content h2 { margin:0 0 14px; font-size:26px; }
.credits-content ul { margin:0; padding-left:20px; }
.credits-content li { margin:9px 0; color:#526a79; font-size:14px; line-height:1.7; }
.credits-content a { color:#315f7e; text-decoration:underline; }
.credits-content a:focus-visible { outline:3px solid #d5a755; outline-offset:3px; }
</style>
