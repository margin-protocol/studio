/**
 * 分類與開發狀態的定義
 * 新增分類：在 categories 加一筆，作品的 category 填入對應的 id 即可。
 */

// label 為英文名稱（英文版直接使用），labelZh 為中文名稱
export const categories = [
  { id: 'digital-product', label: 'Digital Product', labelZh: '數位產品' },
  { id: 'narrative', label: 'Narrative', labelZh: '敘事' },
  { id: 'knowledge', label: 'Digital / Knowledge', labelZh: '知識系統' },
  { id: 'experimental', label: 'Experimental Narrative', labelZh: '實驗敘事' },
]

/**
 * tone 對應畫面上的顏色：
 *   live    → 霧紫實心點
 *   dev     → 灰銅點
 *   pending → 空心點
 */
export const statuses = {
  // en：狀態代碼（中英文版都顯示）；labelEn：英文版的完整說法（搜尋、SEO 用）
  live: { label: '已上線', en: 'LIVE', labelEn: 'Live', tone: 'live' },
  development: { label: '開發中', en: 'IN DEVELOPMENT', labelEn: 'In development', tone: 'dev' },
  'concept-dev': { label: '概念／開發中', en: 'CONCEPT / IN DEV', labelEn: 'Concept / in development', tone: 'dev' },
  concept: { label: '概念階段', en: 'CONCEPT', labelEn: 'Concept', tone: 'pending' },
  prototype: { label: '原型測試', en: 'PROTOTYPE', labelEn: 'Prototype', tone: 'dev' },
  reserved: { label: '資料保留中', en: 'RESERVED', labelEn: 'Reserved', tone: 'pending' },
  personal: { label: '個人使用中', en: 'IN USE', labelEn: 'In personal use', tone: 'dev' },
  invite: { label: '索取連結遊玩', en: 'BY REQUEST', labelEn: 'Playable by request', tone: 'live' },
}

export function getCategory(id) {
  return categories.find((c) => c.id === id) ?? { id, label: id, labelZh: id }
}

export function getStatus(id) {
  return statuses[id] ?? { label: '未標示', en: 'UNKNOWN', labelEn: 'Unknown', tone: 'pending' }
}

/** 依語言取分類名稱 */
export function categoryLabel(cat, lang) {
  return lang === 'en' ? cat.label : cat.labelZh
}
