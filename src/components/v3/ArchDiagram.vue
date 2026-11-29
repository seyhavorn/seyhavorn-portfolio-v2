<script setup lang="ts">
defineProps<{
  layers: { label: string; nodes: string[]; core?: boolean }[]
  title: string
}>()
</script>

<template>
  <figure class="v3-grid flex flex-col rounded-lg border border-line bg-canvas p-4 sm:p-6">
    <figcaption class="mb-5 flex items-center justify-between gap-4">
      <span class="v3-label">Architecture</span>
      <span class="font-geist-mono text-[11px] text-ink-3">simplified</span>
    </figcaption>

    <ol :aria-label="`${title} architecture, top to bottom`">
      <li v-for="(layer, i) in layers" :key="layer.label">
        <div class="grid gap-2 sm:grid-cols-[92px_1fr] sm:items-center sm:gap-4">
          <span class="font-geist-mono text-[11px] uppercase tracking-[0.1em] text-ink-3">{{ layer.label }}</span>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="node in layer.nodes"
              :key="node"
              :class="[
                'rounded-md border px-2.5 py-1.5 font-geist-mono text-[12.5px] leading-tight',
                layer.core
                  ? 'border-signal/50 bg-signal-soft text-ink'
                  : 'border-line-strong bg-surface text-ink-2',
              ]"
            >
              {{ node }}
            </li>
          </ul>
        </div>
        <!-- Connector -->
        <div v-if="i < layers.length - 1" class="py-1 sm:pl-[108px]" aria-hidden="true">
          <svg class="ml-4 h-5 w-3 text-line-strong" viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="1.25">
            <path d="M6 0v18M2.5 14.5 6 18l3.5-3.5" />
          </svg>
        </div>
      </li>
    </ol>
  </figure>
</template>
