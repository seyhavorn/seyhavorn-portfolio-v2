<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { cvData } from '../data/cv'
import SiteHeader from '../components/v3/SiteHeader.vue'
import HeroSection from '../components/v3/HeroSection.vue'
import WorkSection from '../components/v3/WorkSection.vue'
import ExperienceSection from '../components/v3/ExperienceSection.vue'
import CapabilitiesSection from '../components/v3/CapabilitiesSection.vue'
import ContactSection from '../components/v3/ContactSection.vue'

type Theme = 'dark' | 'light'
const STORAGE_KEY = 'v3-theme'

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const theme = ref<Theme>(initialTheme())

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

watch(theme, (t) => {
  document.body.dataset.v3Theme = t
  try {
    localStorage.setItem(STORAGE_KEY, t)
  } catch {
    /* storage unavailable */
  }
})

onMounted(() => {
  document.body.dataset.v3Theme = theme.value
})
onUnmounted(() => {
  delete document.body.dataset.v3Theme
})

const info = cvData.personalInfo
const year = new Date().getFullYear()
</script>

<template>
  <div class="v3 relative z-10" :data-theme="theme">
    <a href="#work" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">
      Skip to content
    </a>
    <SiteHeader :theme="theme" @toggle-theme="toggleTheme" />
    <main>
      <HeroSection />
      <WorkSection />
      <ExperienceSection />
      <CapabilitiesSection />
      <ContactSection />
    </main>
    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-8 font-geist-mono text-[12px] text-ink-3 sm:px-8">
        <span>© {{ year }} {{ info.firstName }} {{ info.lastName }}</span>
        <span>Built with Vue &amp; Tailwind</span>
      </div>
    </footer>
  </div>
</template>
