import type { Directive } from 'vue'

// One shared observer for every `v-reveal` element on the page.
const observer =
  typeof window !== 'undefined' && 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              obs.unobserve(entry.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      )
    : null

/** Fade/slide an element in the first time it scrolls into view. Disabled by prefers-reduced-motion (CSS). */
export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    el.classList.add('reveal')
    if (observer) observer.observe(el)
    else el.classList.add('is-visible')
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
