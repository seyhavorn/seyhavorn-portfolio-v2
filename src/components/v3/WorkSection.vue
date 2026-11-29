<script setup lang="ts">
import { cvData } from '../../data/cv'
import ArchDiagram from './ArchDiagram.vue'
import Icon from './Icon.vue'
import SectionHeading from './SectionHeading.vue'
import { vReveal } from './reveal'
import { liveLink, displayHost } from './projectLinks'

const featured = cvData.projects.filter((p) => p.featured)
const rest = cvData.projects.filter((p) => !p.featured)
</script>

<template>
  <section id="work" class="border-t border-line py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title="Systems I've designed and shipped"
        :lede="`${cvData.projects.length} projects in total. ${featured.length} backend systems in depth — the architecture, the infrastructure and the design decisions behind them — then the rest. Source code and walkthroughs are available on request.`"
      />

      <!-- Case studies -->
      <div class="space-y-6">
        <article
          v-for="(project, i) in featured"
          :key="project.title"
          v-reveal
          class="grid gap-8 rounded-xl border border-line bg-surface p-5 sm:p-7 md:grid-cols-12 md:gap-10 md:p-10"
        >
          <div class="flex flex-col md:col-span-5">
            <p class="v3-label">
              <span class="text-signal">{{ String(i + 1).padStart(2, '0') }}</span> · {{ project.type }}
            </p>
            <h3 class="mt-3 text-balance text-[24px] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[28px]">
              {{ project.title }}
            </h3>
            <p v-if="project.role" class="mt-2 font-geist-mono text-[12px] text-ink-3">Role · {{ project.role }}</p>
            <p class="mt-4 text-[16px] leading-relaxed text-ink-2">{{ project.description }}</p>

            <div v-if="project.decisions" class="mt-6">
              <p class="v3-label !text-[11px]">Design decisions</p>
              <ul class="mt-3 space-y-2.5">
                <li v-for="item in project.decisions" :key="item" class="flex gap-3 text-[14.5px] leading-relaxed text-ink">
                  <span class="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {{ item }}
                </li>
              </ul>
            </div>

            <div v-if="project.facts" class="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div v-for="fact in project.facts" :key="fact.label">
                <p class="text-[22px] font-semibold leading-none tracking-[-0.02em] text-ink">{{ fact.value }}</p>
                <p class="mt-2 text-[13px] leading-snug text-ink-3">{{ fact.label }}</p>
              </div>
            </div>

            <ul class="mt-8 flex flex-wrap gap-1.5" aria-label="Tech stack">
              <li v-for="tech in project.techStack" :key="tech" class="v3-tag">{{ tech }}</li>
            </ul>

            <div class="mt-auto pt-8">
              <a
                v-if="liveLink(project.link)"
                :href="liveLink(project.link)!"
                target="_blank"
                rel="noopener"
                class="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-signal"
              >
                Visit {{ displayHost(liveLink(project.link)!) }}
                <Icon name="arrow-up-right" class="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p v-else class="font-geist-mono text-[12px] text-ink-3">Walkthrough available on request</p>
            </div>
          </div>

          <div class="md:sticky md:top-24 md:col-span-7 md:self-start">
            <ArchDiagram v-if="project.architecture" :layers="project.architecture" :title="project.title" />
          </div>
        </article>
      </div>

      <!-- Remaining projects -->
      <div v-reveal class="mt-20">
        <h3 class="v3-label mb-4">More projects · {{ rest.length }}</h3>
        <ul class="divide-y divide-line border-y border-line">
          <li v-for="project in rest" :key="project.title" class="grid gap-3 py-6 md:grid-cols-12 md:gap-6">
            <div class="md:col-span-4">
              <p class="text-[17px] font-medium leading-snug text-ink">{{ project.title }}</p>
              <p class="mt-1 font-geist-mono text-[12px] text-ink-3">{{ project.type }}</p>
            </div>
            <div class="md:col-span-6">
              <p class="text-[15px] leading-relaxed text-ink-2">{{ project.description }}</p>
              <ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Tech stack">
                <li v-for="tech in project.techStack.slice(0, 5)" :key="tech" class="v3-tag">{{ tech }}</li>
              </ul>
            </div>
            <div class="md:col-span-2 md:text-right">
              <a
                v-if="liveLink(project.link)"
                :href="liveLink(project.link)!"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-1 text-[14px] text-ink hover:text-signal"
              >
                Live <Icon name="arrow-up-right" class="h-3.5 w-3.5" />
              </a>
              <span v-else class="font-geist-mono text-[12px] text-ink-3">On request</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
