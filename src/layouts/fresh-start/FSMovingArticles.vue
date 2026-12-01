<template>
  <section class="moving-articles" :aria-labelledby="headingId">
    <div class="articles-inner">
      <p class="articles-eyebrow">A little helpful reading</p>
      <h2 :id="headingId">{{ heading }}</h2>
      <p class="articles-intro">{{ intro }}</p>
      <div class="articles-grid">
        <article v-for="(article, index) in articles" :key="article.title">
          <img class="article-image" :src="article.image" :alt="article.imageAlt" loading="lazy" />
          <div class="article-preview">
            <span class="article-number">0{{ index + 1 }}</span>
            <h3>{{ article.title }}</h3>
            <p>{{ article.description }}</p>
          </div>
          <details>
            <summary><span class="read-more">Read more</span><span class="read-less">Read less</span><span class="visually-hidden">: {{ article.title }}</span><span aria-hidden="true">↓</span></summary>
            <div class="article-body">
              <p v-for="paragraph in article.paragraphs" :key="paragraph">{{ paragraph }}</p>
            </div>
          </details>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  headingId: { type: String, required: true },
  heading: { type: String, required: true },
  intro: { type: String, required: true },
  articles: { type: Array, required: true },
});
</script>

<style scoped>
.moving-articles { padding:72px 28px; background:#edf3f7; }
.articles-inner { max-width:1028px; margin:auto; }
.articles-eyebrow { margin:0 0 15px; color:#3e78a0; font-size:11px; font-weight:700; letter-spacing:1.6px; text-transform:uppercase; }
.moving-articles h2 { margin:0; font-size:clamp(30px,3vw,42px); line-height:1.15; }
.articles-intro { max-width:560px; margin:15px 0 0; color:#526a79; font-size:14px; line-height:1.8; }
.articles-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); align-items:start; gap:18px; margin-top:30px; }
.articles-grid article { overflow:hidden; background:#fff; border:1px solid #d5e4ed; }
.article-image { display:block; width:100%; aspect-ratio: 1.65; object-fit:cover; background:#dceaf2; }
.article-preview { padding:24px 24px 0; }
.article-preview p { margin:0; color:#526a79; font-size:14px; line-height:1.7; }
details { padding:20px 24px 24px; }
summary { display:inline-flex; align-items:center; gap:10px; padding:12px 16px; background:#315f7e; color:#fff; font-size:12px; font-weight:700; cursor:pointer; list-style:none; }
summary::-webkit-details-marker { display:none; }
summary:focus-visible { outline:3px solid #d5a755; outline-offset:3px; }
summary:hover { background:#234b67; }
.article-number { color:#3e78a0; font-size:12px; font-weight:700; }
.moving-articles h3 { margin:12px 0; font-size:22px; line-height:1.25; }
.read-less, details[open] .read-more { display:none; }
details[open] .read-less { display:inline; }
details[open] summary > span:last-child { transform:rotate(180deg); }
.visually-hidden { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
.article-body { padding-top:20px; }
.article-body p { margin:0 0 12px; color:#526a79; font-size:14px; line-height:1.8; }
.article-body p:last-child { margin-bottom:0; }
@media (max-width:700px) {
  .moving-articles { padding:52px 24px; }
  .articles-grid { grid-template-columns:1fr; }
}
</style>
