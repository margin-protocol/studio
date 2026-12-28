import { useId } from 'react'
import { useI18n } from '../i18n/useI18n.js'

/**
 * 作品封面
 * - work.cover 有填圖片路徑 → 顯示圖片（延遲載入）
 * - 沒有圖片 → 依 work.motif 產生幾何封面，不使用任何來源不明的圖片
 */
export default function WorkCover({ work, className = '', large = false }) {
  const { t } = useI18n()
  if (work.cover) {
    return (
      <img
        src={work.cover.startsWith('/') ? import.meta.env.BASE_URL + work.cover.slice(1) : work.cover}
        alt={t.coverImage(work.title)}
        loading="lazy"
        decoding="async"
        className={`aspect-[16/10] w-full object-cover ${className}`}
      />
    )
  }

  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-card ${className}`}>
      <GeneratedCover motif={work.motif} code={work.code} large={large} label={t.cover(work.code)} />
    </div>
  )
}

const stroke = 'var(--mp-mist)'
const bronze = 'var(--mp-bronze)'
const fg = 'var(--mp-fg)'

function GeneratedCover({ motif, code, large, label }) {
  const uid = useId().replace(/:/g, '')
  const grid = `grid-${uid}`
  const glow = `glow-${uid}`

  return (
    <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--mp-line)" strokeWidth="0.6" />
        </pattern>
        <radialGradient id={glow} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.18" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${grid})`} />
      <rect width="400" height="250" fill={`url(#${glow})`} />

      <g className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" style={{ transformOrigin: '200px 125px' }}>
        {motif === 'calendar' && <Calendar />}
        {motif === 'pages' && <Pages />}
        {motif === 'lattice' && <Lattice />}
        {motif === 'void' && <Void />}
        {motif === 'phone' && <Phone />}
        {motif === 'chairs' && <Chairs />}
        {motif === 'cards' && <Cards />}
        {motif === 'spread' && <Spread />}
        {motif === 'core' && <Core />}
        {(!motif || motif === 'door') && <Door />}
      </g>

    </svg>
  )
}

/* little-days：日子格 + 少數被記住的日子 */
function Calendar() {
  const marked = new Set([3, 9, 10, 17, 26, 30])
  const cells = []
  for (let i = 0; i < 35; i++) {
    const x = 120 + (i % 7) * 24
    const y = 58 + Math.floor(i / 7) * 24
    cells.push(
      <rect
        key={i}
        x={x}
        y={y}
        width="16"
        height="16"
        fill={marked.has(i) ? stroke : 'none'}
        fillOpacity={marked.has(i) ? 0.55 : 0}
        stroke={marked.has(i) ? stroke : 'var(--mp-line)'}
        strokeWidth="0.8"
      />,
    )
  }
  return (
    <>
      <rect x="108" y="40" width="184" height="148" fill="none" stroke={bronze} strokeWidth="0.8" />
      <line x1="108" y1="50" x2="292" y2="50" stroke={bronze} strokeWidth="0.5" />
      {cells}
    </>
  )
}

/* Off-Page：錯開的書頁與一枚索引標籤 */
function Pages() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={138 + i * 14}
          y={46 - i * 8}
          width="110"
          height="150"
          fill="var(--mp-card)"
          stroke={i === 2 ? stroke : bronze}
          strokeWidth="0.9"
        />
      ))}
      <path d="M276 30 v26 l-14 0" fill="none" stroke={stroke} strokeWidth="0.9" />
      <rect x="278" y="58" width="16" height="30" fill={stroke} fillOpacity="0.6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="180" y1={70 + i * 14} x2={i === 5 ? 226 : 252} y2={70 + i * 14} stroke="var(--mp-line)" strokeWidth="1" />
      ))}
      <line x1="170" y1="40" x2="170" y2="170" stroke={stroke} strokeWidth="0.6" strokeDasharray="2 4" />
    </>
  )
}

/* LEXNOTE：節點與連線構成的體系圖 */
function Lattice() {
  const nodes = [
    [200, 62], [140, 110], [260, 110], [110, 172], [170, 172], [230, 172], [290, 172],
  ]
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 5]]
  return (
    <>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={bronze} strokeWidth="0.8" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 12} y={y - 8} width="24" height="16" fill="var(--mp-card)" stroke={i === 0 ? stroke : bronze} strokeWidth="0.9" />
          {i === 0 && <rect x={x - 6} y={y - 2} width="12" height="4" fill={stroke} fillOpacity="0.7" />}
        </g>
      ))}
    </>
  )
}

/* NULL：同心門框、空集合與掃描線 */
function Void() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={150 + i * 12}
          y={34 + i * 12}
          width={100 - i * 24}
          height={180 - i * 24}
          fill="none"
          stroke={i === 3 ? stroke : bronze}
          strokeOpacity={1 - i * 0.15}
          strokeWidth="0.8"
        />
      ))}
      <circle cx="200" cy="124" r="16" fill="none" stroke={fg} strokeOpacity="0.8" strokeWidth="1" />
      <line x1="186" y1="140" x2="214" y2="108" stroke={fg} strokeOpacity="0.8" strokeWidth="1" />
      <line x1="60" y1="124" x2="340" y2="124" stroke={stroke} strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="1 5" />
    </>
  )
}

/* 手機小工具：手機外框與主畫面上的小工具 */
function Phone() {
  return (
    <>
      <rect x="160" y="30" width="80" height="190" rx="12" fill="none" stroke={bronze} strokeWidth="0.9" />
      <line x1="188" y1="40" x2="212" y2="40" stroke={bronze} strokeWidth="0.9" />
      <rect x="170" y="56" width="60" height="60" rx="6" fill={stroke} fillOpacity="0.35" stroke={stroke} strokeWidth="0.9" />
      <circle cx="200" cy="80" r="9" fill="none" stroke={fg} strokeOpacity="0.7" strokeWidth="0.9" />
      <path d="M186 106 q14 -14 28 0" fill="none" stroke={fg} strokeOpacity="0.7" strokeWidth="0.9" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={170 + (i % 2) * 32} y={126 + Math.floor(i / 2) * 32} width="28" height="26" rx="5" fill="none" stroke="var(--mp-line)" strokeWidth="1" />
      ))}
    </>
  )
}

/* 愛的未完成式：相對的兩張椅子，中間一條沒有打結的線 */
function Chairs() {
  return (
    <>
      <path d="M120 70 V190 M120 140 H170 V190 M120 140 V70" fill="none" stroke={bronze} strokeWidth="0.9" />
      <path d="M280 70 V190 M280 140 H230 V190" fill="none" stroke={bronze} strokeWidth="0.9" />
      <line x1="108" y1="190" x2="292" y2="190" stroke="var(--mp-line)" strokeWidth="1" />
      <path d="M170 128 C 185 108, 196 140, 199 124" fill="none" stroke={stroke} strokeWidth="1" />
      <path d="M230 128 C 215 148, 206 112, 203 126" fill="none" stroke={stroke} strokeWidth="1" />
    </>
  )
}

/* 偶然成像：攤開的三張牌，中間那張翻開成一格取景框 */
function Cards() {
  const backs = [
    { r: -14, x: 150 },
    { r: 14, x: 250 },
  ]
  return (
    <>
      {backs.map((c, i) => (
        <g key={i} transform={`rotate(${c.r} ${c.x} 190)`}>
          <rect x={c.x - 34} y="62" width="68" height="104" rx="4" fill="var(--mp-card)" stroke={bronze} strokeWidth="0.9" />
          <rect x={c.x - 26} y="70" width="52" height="88" rx="2" fill="none" stroke="var(--mp-line)" strokeWidth="1" />
          <path d={`M${c.x} 98 l10 16 l-10 16 l-10 -16 z`} fill="none" stroke={bronze} strokeWidth="0.8" />
        </g>
      ))}
      <rect x="164" y="50" width="72" height="112" rx="4" fill="var(--mp-card)" stroke={stroke} strokeWidth="1" />
      {/* 取景框四角 */}
      <path d="M176 70 v-8 h8 M216 62 h8 v8 M224 130 v8 h-8 M184 138 h-8 v-8" fill="none" stroke={fg} strokeOpacity="0.75" strokeWidth="0.9" />
      <circle cx="200" cy="100" r="9" fill={stroke} fillOpacity="0.5" />
      <line x1="176" y1="150" x2="224" y2="150" stroke="var(--mp-line)" strokeWidth="1" />
      <line x1="60" y1="200" x2="340" y2="200" stroke={stroke} strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="1 5" />
    </>
  )
}

/* 頁間居民：左右兩頁之間的格位，住進來的居民會亮起 */
function Spread() {
  const arrived = new Set([1, 4, 9, 11])
  return (
    <>
      <rect x="108" y="56" width="88" height="148" fill="none" stroke={bronze} strokeWidth="0.9" />
      <rect x="204" y="56" width="88" height="148" fill="none" stroke={bronze} strokeWidth="0.9" />
      <line x1="200" y1="44" x2="200" y2="216" stroke={fg} strokeOpacity="0.45" strokeWidth="0.8" />
      {Array.from({ length: 12 }, (_, i) => {
        const on = arrived.has(i)
        return (
          <ellipse
            key={i}
            cx={(i < 6 ? 133 : 229) + (i % 2) * 38}
            cy={84 + Math.floor((i % 6) / 2) * 46}
            rx="10"
            ry="13"
            fill={on ? stroke : 'none'}
            fillOpacity={on ? 0.5 : 0}
            stroke={on ? stroke : bronze}
            strokeOpacity={on ? 1 : 0.7}
            strokeWidth="0.9"
          />
        )
      })}
    </>
  )
}

/* 知識協定：機器「零」的核心，外圈十二格是十二章，學會的會亮起 */
function Core() {
  const learned = 5
  return (
    <>
      <path d="M184 36 A90 90 0 0 0 126 175" fill="none" stroke={stroke} strokeWidth="1" />
      <path d="M216 36 A90 90 0 0 1 274 175" fill="none" stroke={bronze} strokeWidth="0.9" />
      {Array.from({ length: 12 }, (_, i) => {
        const on = i < learned
        return (
          <rect
            key={i}
            x="191"
            y="54"
            width="18"
            height="9"
            transform={`rotate(${i * 30} 200 125)`}
            fill={on ? stroke : 'none'}
            fillOpacity={on ? 0.55 : 0}
            stroke={on ? stroke : bronze}
            strokeWidth="0.9"
          />
        )
      })}
      <circle cx="200" cy="125" r="34" fill="none" stroke="var(--mp-line)" strokeWidth="1" />
      <circle cx="200" cy="125" r="24" fill={stroke} fillOpacity="0.35" stroke={stroke} strokeWidth="0.9" />
      <circle cx="200" cy="125" r="8" fill="none" stroke={fg} strokeOpacity="0.8" strokeWidth="1" />
    </>
  )
}

/* 預設：幾何門框 */
function Door() {
  return (
    <>
      <rect x="160" y="40" width="80" height="170" fill="none" stroke={bronze} strokeWidth="0.9" />
      <rect x="172" y="52" width="56" height="158" fill="none" stroke={stroke} strokeWidth="0.9" />
      <line x1="200" y1="60" x2="200" y2="210" stroke={fg} strokeOpacity="0.5" strokeWidth="0.8" />
    </>
  )
}
