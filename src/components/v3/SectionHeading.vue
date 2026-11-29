<script setup lang="ts">
import { vReveal } from './reveal'

defineProps<{ index: string; eyebrow: string; title: string; lede?: string }>()
</script>

<template>
  <div v-reveal class="mb-12 grid gap-4 md:mb-16 md:grid-cols-12 md:gap-6">
    <p class="v3-label md:col-span-4 md:pt-3">
      <span class="text-signal">{{ index }}</span> / {{ eyebrow }}
    </p>
    <div class="md:col-span-8">
      <h2 class="text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[40px]">
        {{ title }}
      </h2>
      <p v-if="lede" class="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{{ lede }}</p>
    </div>
  </div>
</template>
