<script setup lang="ts">
import { cvData } from '../../data/cv'
import SectionHeading from './SectionHeading.vue'
import { vReveal } from './reveal'

// Merge "services" (what I do) into "skill categories" (what I use) by shared icon key.
const groups = cvData.skillCategories.map((cat) => ({
  ...cat,
  description: cvData.services.find((s) => s.icon === cat.icon)?.description,
}))

const PRIMARY = 85
const { education, certifications, languages } = cvData
</script>

<template>
  <section id="capabilities" class="border-t border-line py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading
        index="03"
        eyebrow="Capabilities"
        title="What I work on, and what I work with"
      />

      <div v-reveal class="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        <div v-for="(group, i) in groups" :key="group.label" class="flex flex-col bg-canvas p-6 md:p-7">
          <div class="flex items-baseline justify-between gap-4">
            <h3 class="text-[17px] font-semibold text-ink">{{ group.label }}</h3>
            <span class="font-geist-mono text-[12px] text-ink-3">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <p v-if="group.description" class="mt-2 text-[14.5px] leading-relaxed text-ink-2">{{ group.description }}</p>
          <ul class="mt-5 flex flex-wrap gap-1.5 pt-1">
            <li
              v-for="skill in group.skills"
              :key="skill.name"
              :class="['v3-tag', skill.percentage >= PRIMARY ? 'v3-tag--strong' : '']"
            >
              {{ skill.name }}
            </li>
          </ul>
        </div>
      </div>
      <p class="mt-4 flex items-center gap-2 font-geist-mono text-[12px] text-ink-3">
        <span class="v3-tag v3-tag--strong !px-1.5 !py-0 text-[10px]">Aa</span>
        Outlined = primary, day-to-day stack
      </p>

      <!-- Credentials -->
      <div v-reveal class="mt-20 grid gap-8 border-t border-line pt-10 md:grid-cols-12 md:gap-6">
        <h3 class="v3-label md:col-span-3">Credentials</h3>
        <div class="grid gap-10 sm:grid-cols-3 md:col-span-9">
          <div>
            <p class="v3-label mb-3 !text-[11px]">Education</p>
            <p class="text-[15px] font-medium text-ink">{{ education.degree }}</p>
            <p class="mt-1 text-[14px] text-ink-3">{{ education.school }} · {{ education.year }}</p>
          </div>
          <div>
            <p class="v3-label mb-3 !text-[11px]">Certifications</p>
            <ul class="space-y-3">
              <li v-for="cert in certifications" :key="cert.title">
                <p class="text-[15px] font-medium text-ink">{{ cert.title }}</p>
                <p class="mt-0.5 text-[14px] text-ink-3">{{ cert.issuer }} · {{ cert.year }}</p>
              </li>
            </ul>
          </div>
          <div>
            <p class="v3-label mb-3 !text-[11px]">Languages</p>
            <ul class="space-y-3">
              <li v-for="lang in languages" :key="lang.name">
                <p class="text-[15px] font-medium text-ink">{{ lang.name }}</p>
                <p class="mt-0.5 text-[14px] capitalize text-ink-3">{{ lang.level }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
