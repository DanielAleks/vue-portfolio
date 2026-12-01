<template>
  <div class="fs-page">
    <FSNavbar />

    <slot />

    <FSFooter />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import FSNavbar from "./FSNavbar.vue";
import FSFooter from "./FSFooter.vue";

onMounted(() => {
  const loader = document.getElementById("loading__container");
  if (loader) {
    loader.style.display = "none";
  }
});
</script>

<style scoped>
.fs-page {
  --ink: #21384a;
  --muted: #627482;
  --blue: #3e78a0;
  --blue-dark: #2e5b7a;
  --pale-blue: #dceaf2;
  --cream: #f4f7f9;
  --line: #e1e9ee;
  color: var(--ink);
  background: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

.fs-page *,
.fs-page *::before,
.fs-page *::after {
  box-sizing: border-box;
}

.fs-page a {
  color: inherit;
  text-decoration: none;
}

.fs-page a:focus-visible {
  outline: 3px solid #d5a755;
  outline-offset: 4px;
}

</style>
