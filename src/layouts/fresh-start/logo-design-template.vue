<template>
    <section class="logo-showcase" aria-labelledby="logo-showcase-heading">
      <div class="logo-showcase-inner">
        <p class="eyebrow"><span></span> Brand exploration</p>
        <h2 id="logo-showcase-heading">Find a fresh <em>look.</em></h2>
        <p class="logo-showcase-intro">Explore 350 blue logo concepts for Fresh Start. Select a favorite and share its number to help guide the final design.</p>
        <p class="logo-selection" aria-live="polite">
          {{ selectedLogo ? `Selected: Option ${selectedLogo.number} — ${selectedLogo.name}` : "Select a concept to see its number here." }}
        </p>
        <div class="artwork-heading">
          <div>
            <p class="eyebrow"><span></span> Cottage wave collection · 151–350</p>
            <h3>A new chapter by the water</h3>
          </div>
          <p>Inspired by options 112–115: twenty cottage variations with ten slowly moving wave styles. Options 331–335 add a lighter, lined wave.</p>
        </div>
        
        <div class="artwork-heading">
          <div>
            <p class="eyebrow"><span></span> House collection · 101–150</p>
            <h3>A home in motion</h3>
          </div>
          <p>Ten house illustrations, each with five softly moving wave treatments.</p>
        </div>
        <!-- <div class="artwork-grid">
          <button
            v-for="logo in houseLogoArtwork"
            :key="logo.number"
            type="button"
            class="artwork-option"
            :class="{ 'artwork-option-selected': selectedLogo?.number === logo.number }"
            :aria-pressed="selectedLogo?.number === logo.number"
            @click="selectedLogo = logo"
          >
            <span class="artwork-topline"><span>Concept {{ logo.number }}</span><span>{{ selectedLogo?.number === logo.number ? "Selected" : "Select" }}</span></span>
            <span class="artwork-preview house-preview" :class="`house-preview-${logo.treatment.background}`">
              <svg class="artwork-mark house-artwork" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <clipPath :id="`house-wave-${logo.number}`" clipPathUnits="userSpaceOnUse">
                    <path class="house-wave-motion" :d="logo.treatment.wave" />
                  </clipPath>
                </defs>
                <path class="house-wave-motion" :d="logo.treatment.wave" :fill="logo.treatment.color === 'dark' ? '#21384a' : '#3e78a0'" />
                <g fill="none" stroke="#21384a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="logo.roof" />
                  <path :d="logo.detail" stroke-width="2.4" />
                </g>
                <g :clip-path="`url(#house-wave-${logo.number})`" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="logo.roof" />
                  <path :d="logo.detail" stroke-width="2.4" />
                </g>
              </svg>
              <span class="artwork-wordmark">FRESH START <small>MOVING LLC</small></span>
            </span>
            <span class="artwork-name">{{ logo.name }}</span>
          </button>
        </div> -->
        <div class="artwork-heading">
          <div>
            <p class="eyebrow"><span></span> New collection · 01–100</p>
            <h3>Illustrated identity concepts</h3>
          </div>
          <p>Twenty original illustrations, each explored in five different visual treatments.</p>
        </div>
        <!-- <div class="artwork-grid">
          <button
            v-for="logo in logoArtwork"
            :key="logo.number"
            type="button"
            class="artwork-option"
            :class="{ 'artwork-option-selected': selectedLogo?.number === logo.number }"
            :aria-pressed="selectedLogo?.number === logo.number"
            @click="selectedLogo = logo"
          >
            <span class="artwork-topline"><span>Concept {{ logo.number }}</span><span>{{ selectedLogo?.number === logo.number ? "Selected" : "Select" }}</span></span>
            <span class="artwork-preview" :class="`artwork-preview-${logo.treatment.style}`">
              <svg class="artwork-mark" viewBox="0 0 100 100" aria-hidden="true">
                <path :d="logo.treatment.background" fill="#dceaf2" fill-rule="evenodd" />
                <path :d="logo.ink" fill="#21384a" fill-rule="evenodd" />
                <path :d="logo.blue" fill="#3e78a0" fill-rule="evenodd" />
                <path :d="logo.details" fill="none" stroke="#3e78a0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                <path :d="logo.treatment.detail" fill="none" stroke="#3e78a0" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              <span class="artwork-wordmark">FRESH START <small>MOVING LLC</small></span>
            </span>
            <span class="artwork-name">{{ logo.name }}</span>
          </button>
        </div> -->
      </div>
    </section>
</template>