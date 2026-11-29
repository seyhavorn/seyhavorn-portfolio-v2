import { cvData } from '../../data/cv'

/** A project link is "live" only if it points somewhere other than the generic GitHub profile. */
export function liveLink(link?: string | null): string | null {
  if (!link) return null
  const profile = cvData.personalInfo.githubUrl.replace(/\/+$/, '')
  return link.replace(/\/+$/, '') === profile ? null : link
}

export function displayHost(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}
