<script setup lang="ts">
import { ref } from 'vue'
import { cvData } from '../../data/cv'
import Icon from './Icon.vue'
import { vReveal } from './reveal'

const info = cvData.personalInfo
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(info.email)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${info.email}`
  }
}

const channels = [
  { label: 'LinkedIn', value: info.linkedin, href: info.linkedinUrl, icon: 'linkedin' as const },
  { label: 'GitHub', value: info.github, href: info.githubUrl, icon: 'github' as const },
]
</script>

<template>
  <section id="contact" class="border-t border-line py-24 md:py-32">
    <div v-reveal class="mx-auto max-w-6xl px-5 sm:px-8">
      <p class="v3-label"><span class="text-signal">04</span> / Contact</p>
      <h2 class="mt-6 max-w-4xl text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[54px] lg:text-[64px]">
        Have a system that needs building? Let's talk.
      </h2>
      <p class="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2">
        Open to full-time roles, contract work and technical collaborations.
      </p>

      <div class="mt-10 flex flex-wrap items-center gap-3">
        <a :href="`mailto:${info.email}`" class="v3-btn v3-btn--primary max-w-full">
          <Icon name="mail" class="h-4 w-4 shrink-0" />
          <span class="truncate">{{ info.email }}</span>
        </a>
        <button type="button" class="v3-btn v3-btn--ghost" @click="copyEmail">
          <Icon :name="copied ? 'check' : 'copy'" class="h-4 w-4" />
          <span aria-live="polite">{{ copied ? 'Copied' : 'Copy email' }}</span>
        </button>
        <a v-if="info.resumeUrl" :href="info.resumeUrl" download class="v3-btn v3-btn--ghost">
          <Icon name="download" class="h-4 w-4" /> Download CV
        </a>
      </div>

      <ul class="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <li v-for="c in channels" :key="c.label" class="bg-canvas">
          <a :href="c.href" target="_blank" rel="noopener" class="group flex h-full items-center justify-between gap-4 p-5 transition-colors hover:bg-surface">
            <span class="flex items-center gap-3">
              <Icon :name="c.icon" class="h-4 w-4 text-ink-3" />
              <span>
                <span class="v3-label block !text-[11px]">{{ c.label }}</span>
                <span class="mt-0.5 block text-[15px] text-ink">{{ c.value }}</span>
              </span>
            </span>
            <Icon name="arrow-up-right" class="h-4 w-4 text-ink-3 transition-colors group-hover:text-signal" />
          </a>
        </li>
        <li class="flex items-center gap-3 bg-canvas p-5">
          <Icon name="map-pin" class="h-4 w-4 text-ink-3" />
          <span>
            <span class="v3-label block !text-[11px]">Based in</span>
            <span class="mt-0.5 block text-[15px] text-ink">{{ info.location }}</span>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
