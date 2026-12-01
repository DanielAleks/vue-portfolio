<template>
  <header ref="header" class="fs-header" @keydown.esc.stop="onEscape">
    <router-link class="fs-brand" to="/freshstart" aria-label="Fresh Start Moving LLC home" @click="closeMenu()">
      <span class="fs-brand-icon" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <clipPath id="fs-brand-wave" clipPathUnits="userSpaceOnUse">
              <path class="fs-brand-wave" :d="companyLogo.wave.path" />
            </clipPath>
          </defs>
          <path class="fs-brand-wave" :d="companyLogo.wave.path" fill="#21384a" />
          <g fill="none" stroke="#21384a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path :d="companyLogo.roof" />
            <path :d="companyLogo.detail" stroke-width="2.4" />
          </g>
          <g clip-path="url(#fs-brand-wave)" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path :d="companyLogo.roof" />
            <path :d="companyLogo.detail" stroke-width="2.4" />
          </g>
        </svg>
      </span>
      <span class="fs-brand-name">Fresh Start <small>Moving LLC</small></span>
    </router-link>

    <nav id="fs-main-navigation" class="fs-nav" :class="{ 'fs-nav-open': menuOpen }" aria-label="Main navigation">
      <template v-for="item in navItems" :key="item.to">
        <div v-if="item.label === 'Services'" class="fs-services-nav" @mouseenter="onServicesEnter" @mouseleave="onServicesLeave" @focusout="onServicesFocusOut">
          <div class="fs-services-heading">
            <router-link :to="item.to" @click="closeMenu()">
              <component :is="item.icon" class="fs-nav-icon" aria-hidden="true" />
              {{ item.label }}
            </router-link>
            <button ref="servicesButton" class="fs-services-toggle" type="button" :aria-expanded="servicesOpen" aria-controls="fs-services-menu" :aria-label="servicesOpen ? 'Close service links' : 'Open service links'" @click="servicesOpen = !servicesOpen">
              <ChevronDown aria-hidden="true" />
            </button>
          </div>
          <div v-show="servicesOpen" id="fs-services-menu" class="fs-services-menu">
            <p>Moving day support</p>
            <router-link v-for="service in movingServices" :key="service.to" :to="service.to" @click="closeMenu()">{{ service.label }}</router-link>
            <p>Home services</p>
            <router-link v-for="service in homeServiceLinks" :key="service.to" :to="service.to" @click="closeMenu()">{{ service.label }}</router-link>
          </div>
        </div>
        <router-link v-else :to="item.to" @click="closeMenu()">
          <component :is="item.icon" class="fs-nav-icon" aria-hidden="true" />
          {{ item.label }}
        </router-link>
      </template>
    </nav>

    <router-link class="fs-header-cta" to="/freshstart/get-started" @click="closeMenu()">
      Plan your move <span aria-hidden="true">↗</span>
    </router-link>
    <button
      ref="menuButton"
      class="fs-menu-toggle"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="fs-main-navigation"
      :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
      @click="menuOpen = !menuOpen"
    >
      <X v-if="menuOpen" aria-hidden="true" />
      <Menu v-else aria-hidden="true" />
    </button>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { Briefcase, ChevronDown, ClipboardList, Home, Mail, Menu, Users, X } from "lucide-vue-next";
import { companyLogo } from "./cottageWaveArtwork.js";

const navItems = [
  { label: "Home", to: "/freshstart", icon: Home },
  { label: "Services", to: "/freshstart/services", icon: Briefcase },
  { label: "How it works", to: "/freshstart/how-it-works", icon: ClipboardList },
  { label: "About Us", to: "/freshstart/about", icon: Users },
  { label: "Contact", to: "/freshstart/contact", icon: Mail },
];
const movingServices = [
  { label: "Packing help", to: "/freshstart/services/packing-help" },
  { label: "Loading & transportation", to: "/freshstart/services/loading-transportation" },
  { label: "Unloading & settling in", to: "/freshstart/services/unloading-settling" },
];
const homeServiceLinks = [
  { label: "Window cleaning", to: "/freshstart/services/window-cleaning" },
  { label: "Pressure washing", to: "/freshstart/services/pressure-washing" },
  { label: "Interior & exterior painting", to: "/freshstart/services/painting" },
  { label: "Carpentry & trim", to: "/freshstart/services/carpentry-trim" },
  { label: "Roof & gutter maintenance", to: "/freshstart/services/roof-gutter-maintenance" },
];

const menuOpen = ref(false);
const servicesOpen = ref(false);
const header = ref(null);
const menuButton = ref(null);
const servicesButton = ref(null);
const route = useRoute();

function closeMenu(restoreFocus = false) {
  const wasOpen = menuOpen.value;
  menuOpen.value = false;
  servicesOpen.value = false;
  if (restoreFocus && wasOpen) menuButton.value?.focus();
}

function onEscape() {
  if (servicesOpen.value) {
    servicesOpen.value = false;
    servicesButton.value?.focus();
  } else {
    closeMenu(true);
  }
}

function onServicesEnter() {
  if (!mobileBreakpoint.matches) servicesOpen.value = true;
}

function onServicesLeave() {
  if (!mobileBreakpoint.matches) servicesOpen.value = false;
}

function onServicesFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) servicesOpen.value = false;
}

function onPointerDown(event) {
  if (header.value && !header.value.contains(event.target)) closeMenu();
}

function onBreakpointChange(event) {
  if (!event.matches) closeMenu();
}

let mobileBreakpoint;
watch(() => route.fullPath, () => closeMenu());
onMounted(() => {
  document.addEventListener("pointerdown", onPointerDown);
  mobileBreakpoint = window.matchMedia("(max-width: 900px)");
  mobileBreakpoint.addEventListener("change", onBreakpointChange);
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", onPointerDown);
  mobileBreakpoint.removeEventListener("change", onBreakpointChange);
});
</script>

<style scoped>
.fs-header {
  position: sticky;
  top: 0;
  z-index: 100;
  min-height: 82px;
  padding: 0 clamp(22px, 7vw, 104px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  border-bottom: 1px solid #edf1f4;
  color: #21384a;
  background: #fff;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

.fs-header *,
.fs-header *::before,
.fs-header *::after {
  box-sizing: border-box;
}

.fs-header a {
  color: inherit;
  text-decoration: none;
}

.fs-header a:focus-visible,
.fs-header button:focus-visible {
  outline: 3px solid #d5a755;
  outline-offset: 4px;
}

.fs-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.fs-brand-icon {
  width: 39px;
  height: 39px;
  color: #3e78a0;
}

.fs-brand-icon svg {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 8%;
}

.fs-brand-wave {
  transform-origin: 50px 50px;
  animation: fs-brand-wave-drift 16s ease-in-out infinite;
}

@keyframes fs-brand-wave-drift {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(4px, -3px) rotate(2deg); }
  50% { transform: translate(9px, 0) rotate(0deg); }
  75% { transform: translate(4px, 3px) rotate(-2deg); }
}

@media (prefers-reduced-motion: reduce) {
  .fs-brand-wave { animation: none; }
}

.fs-brand-name {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.fs-brand-name small {
  display: block;
  margin-top: 2px;
  color: #627482;
  font-family: "Helvetica Neue", Arial, sans-serif;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.fs-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px clamp(16px, 2vw, 30px);
  margin-left: auto;
}

.fs-nav a,
.fs-header-cta {
  font-size: 12px;
  font-weight: 650;
}

.fs-nav a:hover,
.fs-nav a.router-link-exact-active {
  color: #3e78a0;
}

.fs-services-nav { position:relative; }
.fs-services-heading { display:flex; align-items:center; gap:4px; }
.fs-services-toggle { display:grid; width:24px; height:30px; padding:0; place-items:center; border:0; color:#315f7e; background:transparent; cursor:pointer; }
.fs-services-toggle svg { width:16px; height:16px; }
.fs-services-menu { position:absolute; top:100%; left:-16px; width:250px; padding:10px; border:1px solid #dce7ed; background:#fff; box-shadow:0 12px 30px rgba(33,56,74,.15); }
.fs-services-menu p { margin:10px 10px 4px; color:#627482; font-size:10px; font-weight:700; letter-spacing:1px; text-transform:uppercase; }
.fs-services-menu a { display:block; padding:8px 10px; border-radius:4px; line-height:1.35; }
.fs-services-menu a:hover, .fs-services-menu a.router-link-exact-active { background:#edf3f7; }

.fs-nav-icon,
.fs-menu-toggle {
  display: none;
}

.fs-header-cta {
  display: inline-flex;
  min-height: 42px;
  flex-shrink: 0;
  align-items: center;
  gap: 14px;
  padding: 0 16px;
  color: #fff !important;
  background: #21384a;
  transition: background 180ms ease;
}

.fs-header-cta:hover {
  background: #3e78a0;
}

@media (max-width: 900px) {
  .fs-header {
    min-height: 70px;
    gap: 10px;
    padding: 12px 24px;
  }

  .fs-nav {
    position: absolute;
    top: 100%;
    right: 24px;
    display: none;
    width: min(300px, calc(100vw - 48px));
    max-height: calc(100vh - 82px);
    overflow-y: auto;
    margin: 0;
    padding: 8px;
    border: 1px solid #dce7ed;
    border-radius: 6px;
    background: #fff;
    box-shadow: 0 12px 30px rgba(33, 56, 74, 0.18);
  }

  .fs-nav-open {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .fs-nav a {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 10px 12px;
    border-radius: 4px;
  }

  .fs-nav a:hover,
  .fs-nav a.router-link-exact-active {
    background: #edf3f7;
  }

  .fs-services-heading { gap:0; }
  .fs-services-heading > a { flex:1; }
  .fs-services-toggle { width:48px; height:48px; }
  .fs-services-menu { position:static; width:auto; padding:0 8px 8px 30px; border:0; box-shadow:none; }
  .fs-services-menu a { min-height:38px; padding:8px 10px; }

  .fs-nav-icon {
    display: block;
    width: 19px;
    height: 19px;
    flex-shrink: 0;
    color: #3e78a0;
    stroke-width: 1.8;
  }

  .fs-header-cta {
    min-height: 39px;
    margin-left: auto;
    padding: 0 12px;
    font-size: 11px;
  }

  .fs-menu-toggle {
    display: grid;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    place-items: center;
    padding: 0;
    border: 1px solid #dce7ed;
    border-radius: 4px;
    color: #21384a;
    background: #fff;
    cursor: pointer;
  }

  .fs-menu-toggle svg {
    width: 22px;
    height: 22px;
  }
}

@media (max-width: 380px) {
  .fs-header { padding-right: 14px; padding-left: 14px; gap: 6px; }
  .fs-brand { gap: 5px; }
  .fs-brand-icon { width: 32px; height: 32px; }
  .fs-brand-name { font-size: 15px; }
  .fs-header-cta { gap: 5px; padding: 0 8px; }
  .fs-nav { right: 14px; width: min(300px, calc(100vw - 28px)); }
}
</style>
