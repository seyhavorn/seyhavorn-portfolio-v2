<script setup lang="ts">
import { cvData } from '../../data/cv'
import Icon from './Icon.vue'
import { scrollToSection } from './scroll'

const info = cvData.personalInfo
const profile = cvData.profile
const currentCompany = cvData.experiences[0]
const currentJob = currentCompany?.jobs[0]
const role = info.title.split('·')[0]?.trim() ?? info.title
const projectCount = cvData.projects.length
const featuredCount = cvData.projects.filter((p) => p.featured).length
const city = info.location.split('·')[0]?.trim() ?? info.location
</script>

<template>
  <section id="top" class="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
    <!-- Single background effect: a faint blueprint grid that fades out -->
    <div
      class="v3-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,black,transparent)]"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-12 md:items-end md:gap-10">
      <div class="md:col-span-8">
        <p v-if="info.availability" class="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-geist-mono text-[12px] text-ink-2">
          <span class="relative flex h-2 w-2">
            <span class="v3-ping absolute inset-0 rounded-full bg-emerald-500" />
            <span class="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {{ info.availability }}
        </p>

        <p class="mb-4 text-[17px] font-medium text-ink">
          {{ info.firstName }} {{ info.lastName }} <span class="text-ink-3">— {{ role }}</span>
        </p>
        <h1 class="text-balance text-[42px] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[58px] lg:text-[70px]">
          {{ info.headline }}
        </h1>

        <p class="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink-2">
          {{ profile.short }}
        </p>

        <div class="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" class="v3-btn v3-btn--primary" @click.prevent="scrollToSection('work')">
            See selected work
            <Icon name="arrow-down" class="h-4 w-4" />
          </a>
          <a v-if="info.resumeUrl" :href="info.resumeUrl" download class="v3-btn v3-btn--ghost">
            <Icon name="download" class="h-4 w-4" /> Download CV
          </a>
          <a v-else :href="`mailto:${info.email}`" class="v3-btn v3-btn--ghost">Email me</a>
          <div class="flex gap-2 sm:ml-1">
            <a :href="info.githubUrl" target="_blank" rel="noopener" class="v3-icon-btn" aria-label="GitHub">
              <Icon name="github" class="h-[18px] w-[18px]" />
            </a>
            <a :href="info.linkedinUrl" target="_blank" rel="noopener" class="v3-icon-btn" aria-label="LinkedIn">
              <Icon name="linkedin" class="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <figure class="max-w-[300px] md:col-span-4 md:max-w-none">
        <div class="overflow-hidden rounded-lg border border-line bg-surface">
          <img
            :src="info.photoUrl"
            :alt="`Portrait of ${info.firstName} ${info.lastName}`"
            class="aspect-[4/5] w-full object-cover object-top"
            loading="eager"
            fetchpriority="high"
          />
        </div>
        <figcaption class="mt-3 flex justify-between gap-4 font-geist-mono text-[12px] text-ink-3">
          <span>{{ info.firstName }} {{ info.lastName }}</span>
          <span class="inline-flex items-center gap-1"><Icon name="map-pin" class="h-3.5 w-3.5" />{{ city }}</span>
        </figcaption>
      </figure>
    </div>

    <!-- Quick facts strip -->
    <div class="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8 md:mt-20">
      <dl class="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <div v-if="currentJob" class="bg-canvas p-5">
          <dt class="v3-label">Currently</dt>
          <dd class="mt-1.5 text-[15px] text-ink">{{ currentJob.title }} · {{ currentCompany?.company }}</dd>
        </div>
        <div class="bg-canvas p-5">
          <dt class="v3-label">Focus</dt>
          <dd class="mt-1.5 text-[15px] text-ink">{{ info.focus }}</dd>
        </div>
        <div class="bg-canvas p-5">
          <dt class="v3-label">Experience</dt>
          <dd class="mt-1.5 text-[15px] text-ink">{{ info.experienceDuration }} · {{ info.location }}</dd>
        </div>
        <div class="bg-canvas p-5">
          <dt class="v3-label">Projects</dt>
          <dd class="mt-1.5 text-[15px] text-ink">
            <a href="#work" class="hover:text-signal" @click.prevent="scrollToSection('work')">
              {{ projectCount }} projects · {{ featuredCount }} case studies
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
