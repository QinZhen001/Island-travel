export const plans = [
  {
    id: 'zhuhai-chimelong-2026',
    title: '珠海长隆',
    subtitle: '三天两夜 · 烟花与鲸鲨的周末',
    dates: '2026.12.05 — 12.07',
    duration: '3 天 2 夜',
    people: '2 人',
    description: '周六下午进海洋王国，晚上等一场烟花；周日早进园，第一站去鲸鲨馆。第二晚住宿与返程班次待确认。',
    tags: ['海洋王国', '烟花', '鲸鲨馆'],
    art: { theme: 'ocean-park', label: '横琴烟花 · 鲸鲨奇遇' },
  },
  {
    id: 'wailingding-2026',
    title: '外伶仃岛',
    subtitle: '三天两夜 · 慢下来的一次出海',
    dates: '2026.10.05 — 10.07',
    duration: '3 天 2 夜',
    people: '2 人',
    description: '一天慢逛看海，一天登高看远景，一天慢慢收尾。每天只安排一件正事，其余时间留白。',
    tags: ['海岛', '散步', '海鲜'],
    art: { theme: 'island', label: '伶仃海风 · 登高望远' },
  },
]

export function getPlanUrl(id) {
  return `${import.meta.env.BASE_URL}plans/${encodeURIComponent(id)}/`
}
