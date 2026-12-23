# 各作品的性格

同一套規則，每件作品自己的長相。改任何一站之前，先看它的核心畫面是什麼，不要把別站的樣子搬過來。

| 作品 | 主題代號 | 核心畫面 | 底色 | 強調色 | 邊角 |
| --- | --- | --- | --- | --- | --- |
| 工作室官網 | `studio`、`studio-day` | 午夜的檔案館，編號、入口、頁邊註記 | #19191F／#EEE8DE | #A99AB8／#66577A | 直角 |
| 岔頁 | `offpage` | 一間溫暖的文學收藏室，頁碼和書角的折痕 | #F7F3EC | #772F49 | 2px |
| NULL 無分類者 | `unclassified` | 正在評估你的系統，每一段是不同的內部文件 | #05080D | #9CC4DC | 直角 |
| 第七婚籍管理處 | `seventh` | 冥府的公文櫃台，號碼、表格、印章 | #16121D | #BEA576 | 直角 |
| 愛的未完成式 | `unfinished` | 前面是文學，後面慢慢變成還沒簽名的文件 | #F7F4EE | #9B3B33 | 4px |
| LEXNOTE | `lexnote` | 條文旁邊寫滿眉批的讀書筆記 | #F5F0E6 | #8A3A2C | 8px |
| 棲川手機 | `qichuan` | 暗房安全燈下的一支手機 | #100B0D | #B77F8C | 22px |

第七婚籍的底色照專案規則寫成墨紫黑。朱紅只給印章和主要按鈕，舊金只給線和編號，不發光。

## 自己有整套主題的作品

Little Days 有五套手帳配色，頁間居民有十八套遊戲主題，都讓玩家自己選，不放進上面的主題清單。規則照樣適用，對照這樣看：

| 這套系統 | Little Days | 頁間居民 |
| --- | --- | --- |
| `mp-bg` | `--paper` | `--t-bg` |
| `mp-card` | `--card` | `--t-panel` |
| `mp-fg` | `--ink` | `--t-text` |
| `mp-muted` | `--sub` | `--t-muted` |
| `mp-accent` | `--primary` | `--t-accent` |
| `mp-line` | `--line` | `--t-line` |
| `mp-soft` | `--today-bg` | `--t-selected` |

## 現有網站的變數對照

| 這套系統 | 官網 | 岔頁 | NULL | 愛的未完成式 | LEXNOTE | 棲川手機 |
| --- | --- | --- | --- | --- | --- | --- |
| `mp-bg` | `--mp-bg` | `--cream` | `--bg` | `--paper` | `--bg` | `--bg` |
| `mp-card` | `--mp-card` | `--paper` | `--panel` | `--inner` | `--paper` | `--surface` |
| `mp-fg` | `--mp-fg` | `--ink` | `--fg` | `--ink` | `--ink` | `--fg` |
| `mp-faint` | `--mp-bronze` | `--violet` | `--faint` | `--brown` | `--ink3` | `--dim` |
| `mp-accent` | `--mp-mist` | `--berry` | `--ice` | `--red` | `--accent` | `--rose-text` |
| `mp-soft` | `--mp-glow` | `--mist` | `--ice-soft` | `--player` | `--accent-soft` | `--raised` |
| `mp-line` | `--mp-line` | `--rule` | `--line` | `--line` | `--line` | `--line` |

現有網站沿用自己的變數名稱，數值和規則照這裡。新作品直接用 `tokens.css`。
