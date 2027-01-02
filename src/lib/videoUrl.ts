import type { VideoItem } from "@/config/videos"

/** 从草料二维码 Markdown 接口实时提取最新的 mp4 签名地址（接口允许跨域） */
export async function fetchFreshVideoUrls(shortLink: string): Promise<Record<string, string>> {
  try {
    const sep = shortLink.includes("?") ? "&" : "?"
    const res = await fetch(`${shortLink}${sep}format=md`, { cache: "no-store" })
    if (!res.ok) return {}
    const md = await res.text()
    const re = /视频：\[[^\]]*\]\((https?:\/\/[^)\s]+?\.mp4\?[^)\s]+)\)/g
    const map: Record<string, string> = {}
    let m: RegExpExecArray | null
    while ((m = re.exec(md))) {
      const url = m[1]
      map[url.split("?")[0]] = url
    }
    return map
  } catch {
    return {}
  }
}

export async function refreshVideo(video: VideoItem): Promise<string> {
  const map = await fetchFreshVideoUrls(video.shortLink)
  return map[video.base] || video.url
}
