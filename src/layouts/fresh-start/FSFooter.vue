<template>
  <footer class="fs-footer">
    <div class="footer-inner">
      <div class="footer-intro">
        <router-link class="footer-brand" to="/freshstart" aria-label="Fresh Start Moving LLC home">
          <span class="footer-logo" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <clipPath id="fs-footer-wave">
                  <path :d="companyLogo.wave.path" />
                </clipPath>
              </defs>
              <path :d="companyLogo.wave.path" fill="#21384a" />
              <g fill="none" stroke="#21384a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path :d="companyLogo.roof" />
                <path :d="companyLogo.detail" stroke-width="2.4" />
              </g>
              <g clip-path="url(#fs-footer-wave)" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path :d="companyLogo.roof" />
                <path :d="companyLogo.detail" stroke-width="2.4" />
              </g>
            </svg>
          </span>
          <span>Fresh Start <small>Moving LLC</small></span>
        </router-link>
        <p>Helping you get home to what’s next.</p>
      </div>
      <nav class="footer-group" aria-label="Company">
        <h2>Explore</h2>
        <router-link to="/freshstart">Home</router-link>
        <router-link to="/freshstart/services">Services</router-link>
        <router-link to="/freshstart/how-it-works">How it works</router-link>
        <router-link to="/freshstart/about">About us</router-link>
      </nav>
      <nav class="footer-group" aria-label="Services">
        <h2>Services</h2>
        <router-link to="/freshstart/services/packing-help">Packing help</router-link>
        <router-link to="/freshstart/services/loading-transportation">Loading &amp; transportation</router-link>
        <router-link to="/freshstart/services/unloading-settling">Unloading &amp; settling in</router-link>
        <router-link to="/freshstart/services">Home services</router-link>
      </nav>
      <nav class="footer-group" aria-label="Articles and contact">
        <h2>Helpful links</h2>
        <router-link to="/freshstart/services/packing-help#packing-reading">Packing articles</router-link>
        <router-link to="/freshstart/services/unloading-settling#settling-reading">Settling-in articles</router-link>
        <router-link to="/freshstart/contact">Contact</router-link>
        <router-link to="/freshstart/get-started">Plan your move</router-link>
        <router-link to="/freshstart/credits">Image credits</router-link>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import { companyLogo } from "./cottageWaveArtwork.js";
</script>

<style scoped>
.fs-footer { padding:48px clamp(24px,7vw,104px); color:#dce6ed; background:#21384a; font-family:"Helvetica Neue",Arial,sans-serif; }
.fs-footer * { box-sizing:border-box; }
.footer-inner { max-width:1148px; margin:auto; display:grid; grid-template-columns:1.6fr repeat(3,1fr); gap:32px; }
.fs-footer .footer-brand { display:inline-flex; align-items:center; gap:11px; color:#fff; font:700 18px Georgia,"Times New Roman",serif; text-decoration:none; }
.footer-brand small { display:block; margin-top:3px; color:#b5cfdf; font:600 10px "Helvetica Neue",Arial,sans-serif; letter-spacing:1.2px; text-transform:uppercase; }
.footer-logo { display:block; width:48px; height:48px; flex-shrink:0; overflow:hidden; border-radius:8%; background:#edf5f9; }
.footer-logo svg { display:block; width:100%; height:100%; }
.footer-intro p { margin:16px 0 0; color:#c1d0da; font-size:12px; line-height:1.7; }
.footer-group { display:flex; flex-direction:column; align-items:flex-start; gap:10px; }
.footer-group h2 { margin:0 0 5px; color:#fff; font-size:12px; font-weight:700; letter-spacing:.5px; }
.fs-footer .footer-group a { color:#c1d0da; font-size:12px; line-height:1.5; text-decoration:none; }
.fs-footer .footer-group a:hover { color:#fff; text-decoration:underline; }
.fs-footer a:focus-visible { outline:3px solid #d5a755; outline-offset:4px; }
@media(max-width:850px) { .footer-inner { grid-template-columns:repeat(3,minmax(0,1fr)); } .footer-intro { grid-column:1 / -1; } }
@media(max-width:550px) { .footer-inner { grid-template-columns:repeat(2,minmax(0,1fr)); gap:28px 20px; } .fs-footer { padding:40px 24px; } }
</style>
