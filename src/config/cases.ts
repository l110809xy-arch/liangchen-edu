import { siteConfig } from "./site"

export type CourseCase = {
  slug: string
  name: string
  cover: string
  qr: string
  /** 课程方托管的原始样片视频地址，仅在二级页「前往播放」按钮中使用 */
  source: string
  groupKey: string
  groupLabel: string
  index: number
}

const slugFromPath = (p?: string) => {
  if (!p) return ""
  const m = p.match(/\/([a-z]+-\d{2})\.(?:jpg|png|jpeg|webp)$/i)
  return m ? m[1].toLowerCase() : ""
}

export const allCases: CourseCase[] = siteConfig.courseCases.groups.flatMap((g) =>
  g.items.map((item, i) => ({
    slug: slugFromPath(item.cover) || slugFromPath(item.qr) || `${g.key}-${i + 1}`,
    name: item.name,
    cover: item.cover ?? item.qr,
    qr: item.qr,
    source: item.link,
    groupKey: g.key,
    groupLabel: g.label,
    index: i + 1,
  })),
)

const bySlug = new Map(allCases.map((c) => [c.slug, c]))

export const getCase = (slug: string) => bySlug.get(slug)

export const caseHref = (slug: string) => `#/case/${slug}`

export const slugFromCover = (cover: string) => slugFromPath(cover)

export const relatedCases = (slug: string, limit = 4) => {
  const current = bySlug.get(slug)
  if (!current) return allCases.slice(0, limit)
  const same = allCases.filter((c) => c.groupKey === current.groupKey && c.slug !== slug)
  return (same.length >= limit ? same : [...same, ...allCases.filter((c) => c.groupKey !== current.groupKey)]).slice(0, limit)
}
