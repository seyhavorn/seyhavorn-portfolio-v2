<script setup lang="ts">
import { reactive } from 'vue'
import { cvData } from '../../data/cv'
import SectionHeading from './SectionHeading.vue'
import { vReveal } from './reveal'

const TAG_LIMIT = 6
const experiences = cvData.experiences
const expanded = reactive<Record<string, boolean>>({})

type Job = (typeof experiences)[number]['jobs'][number]

function tagNames(job: Job): string[] {
  return job.tags ?? []
}

function highlights(job: Job): string[] {
  return job.achievements ?? []
}

/** "Aug 2025 – Present · 1 yr 4 mos" → ["Aug 2025 – Present", "1 yr 4 mos"] */
function splitPeriod(period: string): [string, string] {
  const [range = period, duration = ''] = period.split(' · ')
  return [range, duration]
}

const firstTitle = experiences[0]?.jobs.at(-1)?.title ?? ''
const lede = experiences.length === 1 && experiences[0]
  ? `${experiences[0].jobs.length} roles at ${experiences[0].company}, starting as ${firstTitle.toLowerCase()}.`
  : undefined
</script>

<template>
  <section id="experience" class="border-t border-line py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="02" eyebrow="Experience" title="From intern to senior engineer" :lede="lede" />

      <div v-for="(exp, ci) in experiences" :key="exp.company" :class="ci > 0 ? 'mt-20' : ''">
        <div v-reveal class="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
          <h3 class="text-[20px] font-semibold text-ink">{{ exp.company }}</h3>
          <p class="font-geist-mono text-[12px] text-ink-3">
            {{ exp.type }} · {{ exp.totalDuration }} · {{ exp.location }}
          </p>
        </div>

        <ol>
          <li
            v-for="(job, i) in exp.jobs"
            :key="job.title"
            v-reveal
            class="grid gap-3 md:grid-cols-12 md:gap-6"
          >
            <div class="md:col-span-3 md:pt-1">
              <p class="font-geist-mono text-[13px] text-ink-2">{{ splitPeriod(job.period)[0] }}</p>
              <p class="font-geist-mono text-[12px] text-ink-3">{{ splitPeriod(job.period)[1] }}</p>
            </div>

            <div :class="['relative border-l border-line pl-6 md:col-span-9 md:pl-8', i < exp.jobs.length - 1 ? 'pb-12' : '']">
              <span
                :class="[
                  'absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full',
                  job.period.includes('Present')
                    ? 'bg-signal ring-4 ring-signal-soft'
                    : 'border border-line-strong bg-canvas',
                ]"
                aria-hidden="true"
              />
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="text-[19px] font-semibold leading-snug text-ink">{{ job.title }}</h4>
                <span
                  v-if="job.period.includes('Present')"
                  class="rounded-full border border-signal/40 px-2 py-0.5 font-geist-mono text-[11px] text-signal"
                >
                  Current
                </span>
              </div>
              <p class="mt-1 text-[13px] text-ink-3">{{ job.location }}</p>
              <p class="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-ink-2">{{ job.description }}</p>

              <ul v-if="highlights(job).length" class="mt-4 max-w-3xl space-y-2">
                <li v-for="item in highlights(job)" :key="item" class="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <span class="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {{ item }}
                </li>
              </ul>

              <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                <li
                  v-for="tag in expanded[`${ci}-${i}`] ? tagNames(job) : tagNames(job).slice(0, TAG_LIMIT)"
                  :key="tag"
                  class="v3-tag"
                >
                  {{ tag }}
                </li>
                <li v-if="tagNames(job).length > TAG_LIMIT">
                  <button
                    type="button"
                    class="v3-tag cursor-pointer border-dashed hover:text-ink"
                    :aria-expanded="!!expanded[`${ci}-${i}`]"
                    @click="expanded[`${ci}-${i}`] = !expanded[`${ci}-${i}`]"
                  >
                    {{ expanded[`${ci}-${i}`] ? 'Show less' : `+${tagNames(job).length - TAG_LIMIT} more` }}
                  </button>
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
