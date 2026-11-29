<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { cvData } from '../../data/cv'
import Icon from './Icon.vue'
import { scrollToSection } from './scroll'

defineProps<{ theme: 'dark' | 'light' }>()
const emit = defineEmits<{ toggleTheme: [] }>()

const info = cvData.personalInfo
const links = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
]

const active = ref('')
const scrolled = ref(false)
const open = ref(false)
let observer: IntersectionObserver | null = null

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function go(id: string) {
  open.value = false
  scrollToSection(id)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  // Active link = the section crossing the middle band of the viewport.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id === 'top' ? '' : entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const id of ['top', ...links.map((l) => l.id)]) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header
    :class="[
      'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
      scrolled || open ? 'border-line bg-canvas/85 backdrop-blur-md' : 'border-transparent',
    ]"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <a href="#top" class="font-geist-mono text-[14px] tracking-tight text-ink" @click.prevent="go('top')">
        seyha<span class="text-signal">.</span>vorn
      </a>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :aria-current="active === link.id ? 'location' : undefined"
          :class="[
            'rounded-md px-3 py-1.5 text-[14px] transition-colors',
            active === link.id ? 'bg-surface-2 text-ink' : 'text-ink-2 hover:text-ink',
          ]"
          @click.prevent="go(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="v3-icon-btn !h-9 !w-9"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="emit('toggleTheme')"
        >
          <Icon :name="theme === 'dark' ? 'sun' : 'moon'" class="h-4 w-4" />
        </button>
        <a
          :href="`mailto:${info.email}`"
          class="hidden h-9 items-center rounded-md bg-ink px-3.5 text-[14px] font-medium text-canvas transition-opacity hover:opacity-90 md:inline-flex"
        >
          Get in touch
        </a>
        <button
          type="button"
          class="v3-icon-btn !h-9 !w-9 md:hidden"
          :aria-expanded="open"
          aria-controls="v3-mobile-nav"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <Icon :name="open ? 'close' : 'menu'" class="h-4 w-4" />
        </button>
      </div>
    </div>

    <nav v-if="open" id="v3-mobile-nav" class="border-t border-line px-5 pb-5 pt-2 md:hidden" aria-label="Mobile">
      <a
        v-for="link in links"
        :key="link.id"
        :href="`#${link.id}`"
        :class="[
          'flex items-center justify-between rounded-md px-3 py-3 text-[16px]',
          active === link.id ? 'bg-surface-2 text-ink' : 'text-ink-2',
        ]"
        @click.prevent="go(link.id)"
      >
        {{ link.label }}
        <Icon name="arrow-right" class="h-4 w-4 text-ink-3" />
      </a>
      <a :href="`mailto:${info.email}`" class="v3-btn v3-btn--primary mt-3 w-full justify-center">
        <Icon name="mail" class="h-4 w-4" /> Get in touch
      </a>
    </nav>
  </header>
</template>
