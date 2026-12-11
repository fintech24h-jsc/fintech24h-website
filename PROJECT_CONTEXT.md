# PROJECT_CONTEXT.md — Hồ sơ đầy đủ dự án Fintech24h (dành cho mọi AI)

> **Mục đích:** bất kỳ AI nào (Claude Code, Codex, ...) ở bất kỳ tài khoản/máy nào, chỉ cần đọc file này là hiểu dự án là gì, đang chạy trên hạ tầng nào, đã làm gì, cái gì cấm đụng, cái gì còn dở. **Đọc hết file này TRƯỚC KHI chạm vào code.** Sau đó đọc `CLAUDE.md` (hoặc `AGENTS.md`) cho design system, và `DEPLOYMENT.md` nếu đụng vào deploy/WordPress.
>
> **Cập nhật gần nhất:** 2026-10-07 (tạo file). Mục 16 (Nhật ký thay đổi) là **append-only**: mỗi ngày làm việc phải thêm 1 mục mới ở đó.

---

## 0. QUY TẮC DÀNH CHO AI (ĐỌC TRƯỚC)

### 0.1 Quy tắc cập nhật file này (BẮT BUỘC, mỗi ngày làm việc)

Cuối mỗi phiên làm việc (hoặc ngay sau mỗi thay đổi đáng kể), AI **phải** thêm 1 mục vào **Mục 16 — Nhật ký thay đổi** theo mẫu:

```
### YYYY-MM-DD
- **Đã làm:** (thêm/sửa/xoá gì, ở file nào, commit nào nếu có)
- **Vì sao:** (yêu cầu của chủ dự án / lỗi gốc là gì)
- **Trạng thái:** (đã deploy & verify live / mới commit local / dang dở)
- **Việc còn lại / lưu ý cho AI sau:** (nếu có)
```

Ngoài nhật ký, nếu thay đổi làm **sai lệch** một phần khác của file này (ví dụ thêm Worker mới, đổi hạ tầng, thêm route, đổi quy tắc, xử lý xong 1 mục ở Mục 13), phải **sửa luôn phần đó** và ghi vào Mục 16. Không để file tự mâu thuẫn với thực tế. Không bao giờ ghi token/mật khẩu/API key vào file này.

### 0.2 Cách chủ dự án làm việc (rút từ rất nhiều phiên)

- Chủ dự án: **Phat Vo** (CPO, Fintech24h). Giao tiếp bằng **tiếng Việt**; nội dung website thì **tiếng Anh**.
- Muốn AI **tự làm đến cùng rồi báo cáo ngắn gọn**, không hỏi lại vặt. Chỉ hỏi khi quyết định thật sự của chủ dự án (xoá dữ liệu, thay đổi hiển thị, tốn tiền, đụng hạ tầng ngoài repo).
- **Luôn verify trên live** sau khi deploy (curl / chụp màn hình), đừng báo "xong" chỉ vì build xanh. Xem `DEPLOYMENT.md`.
- Git: chỉ commit/push khi được yêu cầu ("commit và deploy"). Commit message kết thúc bằng dòng `Co-Authored-By: Claude ...` theo cấu hình của Claude Code hiện hành.
- Nhiều AI/phiên có thể **làm song song trên cùng repo** (có nhiều branch `claude/*`, `codex/*` và thư mục `.claude/worktrees/`). Trước khi sửa: chạy `git status` + `git log -5`; nếu thấy file đã bị đổi mà mình không làm, **coi là có chủ đích, không revert**. Chỉ `git add` đúng file mình sửa, không `git add -A`.

### 0.3 Sở thích/luật cứng của chủ dự án (đừng vi phạm)

1. **Giữ nguyên hiển thị & hiệu ứng hiện có** khi tối ưu (performance/refactor): chỉ làm thay đổi "vô hình". Muốn đổi giao diện/animation phải hỏi trước.
2. **Không dùng dấu gạch ngang dài "—" (em-dash)** trong nội dung hiển thị: chủ dự án thấy nó "giống AI". Dùng dấu chấm, phẩy, hai chấm. (Giữ trong code comment, và trong thẻ `<title>` kiểu "Tên trang — Fintech24h" là quy ước SEO. En-dash trong khoảng số như `$500K–$1M` thì được.)
3. **Chữ nội dung phải đủ lớn, dễ đọc** (đã nâng `text-sm`→15px, `text-base`→17px ngày 2026-09-06). Không thu nhỏ lại.
4. **Không tạo subdomain mới.** Dùng lại `origin.fintech24h.com` đã có.
5. **DealMakers' Club (`/dealmakers/*`) là microsite độc lập về thiết kế** (header/footer/màu/font riêng). Không dùng chung `BaseLayout`/`Navbar`/`Footer`/`global.css`/màu cyan-purple/font Space Grotesk ở đó. Tránh look "AI template" (lưới icon đều nhau, hiệu ứng mờ nhạt).
6. **i18n DealMakers:** sửa copy tiếng Anh của `/dealmakers/*` thì **phải cập nhật luôn bản dịch** các ngôn ngữ khác (hiện có `ar`, `zh`; sau này thêm nữa cũng áp dụng).
7. **Không đoán/viết đè code Google Apps Script.** Luôn xin bản code hiện tại từ chủ dự án, chỉ sửa kiểu thêm nhánh (additive), test thật, chờ chủ dự án xác nhận.
8. **Không chặn theo quốc gia** ở Cloudflare (khách toàn cầu, Googlebot crawl từ US).
9. Nhiều thao tác cần quyền ngoài repo (WordPress admin/SSH, Google Apps Script editor, Cloudflare dashboard, Google Search Console): AI **không có**. Khi gặp, hướng dẫn chủ dự án làm, đừng giả vờ đã làm.

---

## 1. DỰ ÁN LÀ GÌ

**Fintech24h** (https://fintech24h.com): Blockchain, Fintech & AI marketing agency, trụ sở TP.HCM, Việt Nam (1014 Phạm Văn Đồng, Hiệp Bình). Email: info@fintech24h.com.

Website là **"Revenue Engine"**, không phải portfolio: mục tiêu chuyển Traffic → Leads → Discovery Calls → doanh thu **$20k–$60k/tháng**. Mọi CTA phục vụ việc này.

**6 dịch vụ cốt lõi (không thêm bớt):** KOL & Influencer Marketing, PR & Media, Community Growth & Management, Event Marketing, AI Marketing, Business Development. Ngoài ra có trang Custom Solutions.

**Các mảng trên cùng một repo:**

| Mảng | Là gì |
|---|---|
| Site chính | Trang chủ, About, Services (6 + custom), Contact, Careers, Case Studies (đang ẩn), Privacy/Terms |
| Blog | Bài lấy live từ WordPress headless, ~447 bài, có sidebar TOC, phân trang, category, author |
| SEO pillar pages | 3 trang "Blockchain marketing agency in Vietnam / Singapore / Dubai" |
| **DealMakers' Club** | Microsite chương trình kết nối Founder–Investor "F-Matching Season 3", 3 ngôn ngữ (en/ar/zh) |
| Verify Members | `/verify-members/` công cụ chống giả mạo nhân sự Fintech24h |
| Hạ tầng phụ | 4 Cloudflare Worker, Google Apps Script backend cho form, 2 plugin WordPress, bot Telegram |

Hệ sinh thái liên quan (hiển thị ở footer): Coinstori (coinstori.com), CMO Intern (cmointern.com).

---

## 2. KIẾN TRÚC THỰC TẾ (HIỆN TẠI)

> ⚠️ `CLAUDE.md`/`AGENTS.md` mục 2 mô tả kiến trúc **cũ** ("static output → Cloudflare Pages, GitHub Actions"). **Thực tế khác:** xem dưới. Phần design system/animation trong CLAUDE.md vẫn đúng.

```
                         ┌────────────────────────────────────────────┐
 Trình duyệt/Googlebot → │ Cloudflare edge (zone fintech24h.com)       │
                         └───────────────┬────────────────────────────┘
                                         │
        path khớp 7 pattern WP?          │
   /wp-admin/* /wp-login* /wp-json/*     │
   /wp-content/* /wp-includes/*          │
   /wp-cron.php*                         │
        ├── CÓ ──► Worker fintech24h-wp-proxy ──► origin.fintech24h.com (VPS LiteSpeed, WordPress)
        └── KHÔNG ► Worker fintech24h-website (Astro 4, output "hybrid", @astrojs/cloudflare)
                       ├─ trang tĩnh (prerender): about, services, contact, privacy, terms, careers, ...
                       └─ trang SSR (prerender=false): /, /blog/*, /author/*, sitemap-blog.xml, rss.xml,
                          [slug], [...path]  ──► fetch THẲNG origin.fintech24h.com/wp-json (bỏ qua wp-proxy)
                                                  + cache Workers Cache API (fresh 180s, stale 7 ngày)
```

| Lớp | Công nghệ thật |
|---|---|
| Frontend | **Astro 4.x**, `output: 'hybrid'`, adapter `@astrojs/cloudflare` ^11 |
| Styling | Tailwind CSS 3 + CSS variables (`src/styles/global.css`); DealMakers có `dealmakers.css` riêng |
| React islands | Form (`ServiceInquiryForm`, `JobApplicationForm`, DealMakers forms/directory/CommunityActivity), `CalendlyEmbed` |
| Animation | CSS + IntersectionObserver là chính (GSAP đã gỡ khỏi critical path 2026-07-01); GSAP còn dùng cục bộ ở vài section (vd GlobalNetwork load khi vào viewport) |
| CMS | **WordPress headless** (SEO plugin: **AIOSEO**; REST công khai chỉ GET) |
| Hosting site | **Cloudflare Worker `fintech24h-website`** (Workers + Static Assets), KHÔNG phải Pages |
| Hosting WordPress | VPS/cPanel LiteSpeed, hostname `origin.fintech24h.com` (DNS-only/gray-cloud) |
| Lead backend | **Google Apps Script** Web App (Sheet + Telegram + Email) + HubSpot Forms API (tùy chọn) |
| Analytics | GA4 `G-4TDZQMBWLR` chạy qua Partytown; chỉ chạy sau khi người dùng đồng ý cookie |
| Agent discovery | RFC 8288 Link headers, `/.well-known/api-catalog`, `public/auth.md` |

**Deploy:** push `main` → Cloudflare Workers Builds (cấu hình trong Dashboard, **không có** `.github/workflows`) → `npm run build` → `npx wrangler deploy` (đọc `wrangler.jsonc`). Chi tiết + 3 lỗi đã gặp: **`DEPLOYMENT.md`**.

---

## 3. HẠ TẦNG & TÀI KHOẢN (không chứa secret)

| Thứ | Giá trị / ghi chú |
|---|---|
| Cloudflare account chứa mọi thứ của dự án | `fintech24hvn@gmail.com`, account id `f19a1ad20a5cf825ec8530f167aacc30`. Zone `fintech24h.com` id `7c7732422232ad012784405b66a44bdb` |
| Cloudflare account KHÁC (đừng nhầm) | `thanhphattdc@gmail.com` (zone coinstori.com). `wrangler login` phải đúng tài khoản `fintech24hvn` khi deploy Worker |
| Worker | `fintech24h-website` (site), `fintech24h-wp-proxy`, `fintech24h-blog-monitor` (cron), `fintech24h-dealmakers-community` (Telegram + D1) |
| Project Pages thừa | `fintech24h` (chỉ `fintech24h.pages.dev`, không dùng). `wrangler pages ...` chỉ chạm project thừa này, **không** ảnh hưởng site live |
| Origin WordPress | `origin.fintech24h.com`, A record DNS-only. IP trong tài liệu cũ: `172.96.186.230`; báo cáo 2026-09-21 ghi DNS hiện tại là `172.96.191.232` (cả hai cùng phục vụ WP, cùng DB). Xem `docs/security/origin-lock-risk-report.md` |
| Wrangler | Dev dependency `wrangler ^4`. Phải ghim ^4 mới có tác dụng `assets.html_handling` (sự cố 2026-08-27) |
| Google Apps Script | Source tham khảo trong repo: `workers/apps-script/Code.gs` (đã bỏ secret, dùng placeholder). Bản live giữ token Telegram trong source (xem Mục 13). URL `/exec` hardcode làm fallback trong `src/lib/leadSubmit.ts` (`DEFAULT_LEAD_WEBHOOK`) |
| Biến môi trường dùng trong code | `PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL`, `PUBLIC_CAREERS_WEBHOOK_URL` (fallback hardcode), `PUBLIC_HUBSPOT_PORTAL_ID`, `PUBLIC_HUBSPOT_FORM_ID`, `PUBLIC_DEALMAKERS_PULSE_API_URL`, `WP_API_URL` (tùy chọn). File `.env` không commit |
| Telegram | Một bot dùng chung cho thông báo lead + blog-monitor. Token/chat id là **Worker secrets / Script Properties**, không nằm trong code |
| IndexNow | 2 key file trong `public/`: `4e228d27...txt` (key mà `scripts/indexnow-submit.mjs` dùng) và `55651ac1...txt` (cho hệ thống "SEO Content Studio"). Phải nằm ở `public/` của repo Astro (không phải WordPress), vì Astro Worker sở hữu gốc domain |
| SEO Content Studio | Hệ thống ngoài (VPS `seo-studio-vps`, app `content-auto`) tự đăng bài AI lên WordPress bằng Application Password. **Nghi vấn là nguồn/đường vào của sự cố spam 09/2026** (Mục 11) |
| Search Console | Property `sc-domain:fintech24h.com`. Từng có email lạ được thêm làm owner + sitemap độc (07/2026): luôn kiểm tra Settings → Users and permissions |

---

## 4. BẢN ĐỒ REPO

```
/
├── CLAUDE.md / AGENTS.md        # Luật thiết kế + animation (cho Claude / Codex). Bắt buộc đọc.
├── PROJECT_CONTEXT.md           # (file này) hồ sơ tổng thể + nhật ký thay đổi
├── DEPLOYMENT.md                # Pipeline deploy + 3 sự cố 2026-07-05 + runbook chẩn đoán
├── design-system.md, animation-system.md, anti-ai-patterns.md, fintech24h-design-SKILL.md
├── FINTECH24H_SERVICES_CONTENT_AND_PROMPT.md, Fintech24h_Brand_SEO_Guide.(docx|txt)  # nội dung/brand
├── wrangler.jsonc               # ⚠️ KHÔNG XOÁ. Cấu hình deploy của Worker site chính
├── astro.config.mjs, tailwind.config.mjs, tsconfig.json, package.json
├── public/                      # file tĩnh copy nguyên vào dist/
│   ├── .assetsignore            # ⚠️ KHÔNG XOÁ. Chứa "_worker.js"
│   ├── _headers, _redirects, _routes.json, robots.txt, consent.js, auth.md
│   ├── <key>.txt ×2             # IndexNow
│   ├── dealmakers/              # logo đối tác, ảnh member, og-ss3.png
│   └── og-{vietnam,singapore,dubai}.png, images/, favicon.*
├── src/
│   ├── middleware.ts            # chuẩn hoá host/https/legacy URL, 301; bỏ qua localhost
│   ├── layouts/                 # BaseLayout, BlogLayout, ServiceLayout, DealMakersLayout (độc lập)
│   ├── pages/                   # (xem Mục 5)
│   ├── components/
│   │   ├── layout/              # NavbarFast.astro (đang dùng), Footer, MobileMenu, (Navbar/NavbarReact cũ)
│   │   ├── sections/            # Hero, ServicesGrid, TrustBar, GlobalNetwork, Process, Faq, BlogHighlight, ...
│   │   │   └── dealmakers/      # mọi section của microsite
│   │   ├── seo/                 # SchemaOrg, BreadcrumbSchema, OpenGraph
│   │   └── ui/                  # Button, Card, Badge, CookieBanner, forms, CalendlyEmbed, Pagination
│   ├── lib/                     # wordpress.ts, leadSubmit.ts, hubspot.ts, utils.ts, verify-team.ts
│   ├── data/                    # services, clients, team, jobs, navigation, categorySeo, features
│   │   └── dealmakers/          # ss3(.ar/.zh).ts, content.ts, chrome.ts, members.ts, seasons.ts
│   └── styles/                  # global.css (tokens), dealmakers.css (design system riêng)
├── workers/
│   ├── wp-proxy/                # Worker proxy WordPress  (đọc INCIDENT-README.md trước khi sửa)
│   ├── blog-monitor/            # Cron 2h kiểm tra /blog, báo Telegram  (INCIDENT-README.md)
│   ├── dealmakers-community/    # Telegram webhook + D1 cho "Community Activity" (README.md)
│   └── apps-script/Code.gs      # bản tham khảo backend form (KHÔNG tự deploy)
├── wp-plugin/                   # mu-plugin WordPress, cài tay lên server
│   ├── fintech24h-spam-guard/   # v1.1.1, đưa bài nghi spam về draft
│   └── fintech24h-team-directory/ # CPT team_member + Ecosystem Links cho /verify-members
├── scripts/
│   ├── indexnow-submit.mjs      # chạy ở postbuild, gửi URL sitemap lên IndexNow
│   └── dealmakers-members-scraper/  # dựng lại members.ts từ site nguồn (README có hướng dẫn)
└── docs/
    ├── security/                # báo cáo sự cố spam 09/2026, origin-lock, WAF, prompt cho Content Studio
    └── toplist-audit/           # khảo sát 447 bài (posts-inventory.csv)
```

---

## 5. BẢN ĐỒ ROUTE

**Tĩnh (prerender):** `/about`, `/contact`, `/privacy`, `/terms`, `/services` + 6 trang dịch vụ + `/services/custom-solutions`, `/careers`, `/careers/[slug]` (2 vị trí: Content & Social Media Specialist, Community & Partnership Specialist), `/case-studies` (+`[slug]`; **đang noindex/ẩn** vì WP chưa có CPT `case-study`), 3 pillar `/blockchain-marketing-agency-{vietnam,singapore,dubai}`, `/dealmakers/*`, `/verify-members`, `404`.

**SSR (`prerender=false`):** `/` (trang chủ, vì có BlogHighlight), `/blog`, `/blog/[slug]`, `/blog/page/[page]`, `/blog/category/[category](/page/[page])`, `/author/[...path]`, `/category/[slug]` (legacy), `/[slug]` (301 URL WP cũ về `/blog/{slug}`), `/[...path]` (catch-all + legacy redirect), `/sitemap-blog.xml`, `/rss.xml`.

**DealMakers:** `/dealmakers/` (301 → mùa active), `/dealmakers/ss3/` (landing), `/ss3/join/` (form vào group Telegram, URL riêng để staff gửi cho ứng viên), `/ss3/partner-benefits/`, `/dealmakers/members/` (thư viện member xuyên mùa). Bản dịch: `/dealmakers/ar/...` (RTL) và `/dealmakers/zh/...`.

**URL chuẩn:** trang tĩnh có dấu `/` cuối (`/about/`); blog/author **không** có `/` cuối (`/blog/{slug}`). Điều này do `wrangler.jsonc` (`html_handling: force-trailing-slash`) + `public/_redirects` + `src/middleware.ts` phối hợp. Đổi một trong ba thì phải kiểm tra cả ba.

---

## 6. LUỒNG DỮ LIỆU CHÍNH

### 6.1 WordPress → website (`src/lib/wordpress.ts`)

- `WP_API_BASE` mặc định `https://origin.fintech24h.com/wp-json/wp/v2`, gửi header `Host: fintech24h.com`, UA `Fintech24h-Astro-SSR/1.0`. **Không** quay lại `https://fintech24h.com/wp-json` (gây lỗi 522, xem DEPLOYMENT.md).
- `fetchWP()` cache bằng Workers Cache API: **fresh 180s**, **stale 7 ngày** (dùng khi WP lỗi). `cf.cacheEverything` KHÔNG hiệu quả với request Worker-to-Worker cùng zone.
- Production **không bao giờ fallback sang `MOCK_POSTS`** (chỉ khi `import.meta.env.DEV`). Lỗi thì trả rỗng.
- `isBlogAvailable()` (memoized): menu Blog, link footer, section BlogHighlight trên trang chủ tự **ẩn** khi không lấy được bài.
- Nội dung bài render bằng `set:html`. Hai lớp bảo vệ: `stripEmbeddedJsonLd()` (xoá `<script type="application/ld+json">` nhúng trong thân bài vì có bài chứa JSON hỏng) và `stripHtml()` (xoá luôn nội dung script/style khi tạo excerpt).
- **Bài spam casino/cá cược bị chặn khỏi render, danh sách, RSS, sitemap** (phía Astro, commit 2026-09-19). Plugin `fintech24h-spam-guard` chặn ở phía WordPress.
- `<title>`/og dùng `getSeoTitle()` đọc tiêu đề AIOSEO nếu có.
- WordPress KHÔNG kích hoạt build khi đăng bài. Bài mới hiện sau tối đa ~3 phút nhờ SSR + cache.

### 6.2 Form lead (`src/lib/leadSubmit.ts` → Apps Script)

`submitLead(data, formType, hubspotFields?)` → `fetch(webhook, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON})`. **Không đọc response** (Apps Script trả 302 sang `googleusercontent.com/macros/echo`, đọc cross-origin không ổn định). Fetch resolve = thành công; chỉ lỗi mạng mới báo lỗi.

Backend `doPost` rẽ theo `formType`:
- `dealmakers-ss3` → sheet "DealMakers Apply to Join"
- `dealmakers-ss3-telegram-join` → sheet "DealMakers Telegram Join" (group `@Fi24h_DealMakers_Club`)
- bắt đầu bằng `Job Application` → sheet "Job Applications" (+ lưu CV vào Drive, `JOB_DRIVE_FOLDER_ID`)
- mọi loại khác (Service Inquiry, Contact, Custom Solutions, ...) → sheet "Leads"

Mỗi nhánh có sheet + định dạng Telegram + email riêng. Cột `Status` có dropdown (Pending/Approved/Rejected) cho 2 nhánh DealMakers. Form có checkbox đồng ý marketing (tùy chọn, thêm 2026-08-24). Calendly chỉ nạp sau khi người dùng bấm đồng ý.

**Quy trình sửa Apps Script:** xin bản live từ chủ dự án → sửa additive → kiểm cú pháp `node -e "new Function(src)"` → chủ dự án dán vào editor và Deploy → **Manage deployments → New version của deployment CŨ** (tạo deployment mới sẽ đổi URL `/exec` và làm hỏng site) → test bằng `curl` với dữ liệu ghi rõ `TEST — ignore/delete` → chủ dự án xác nhận → cập nhật lại `workers/apps-script/Code.gs` trong repo.

### 6.3 Đồng ý cookie

`src/components/ui/CookieBanner.astro` + `public/consent.js`: GA4 chỉ chạy sau khi đồng ý (GDPR opt-in). DealMakers có banner riêng (`DealMakersLayout`) dùng chung cookie đồng ý với site chính.

---

## 7. DESIGN SYSTEM (tóm tắt, chi tiết ở `CLAUDE.md` + `design-system.md`)

- Nền tối `--bg-primary #050810`; accent chỉ 2 màu: cyan `#00c8f0`, purple `#7c5cfc` (kèm warm `#f0a278` ở vài chỗ). Font: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (label/số liệu). Phong cách "liquid glass".
- **Có chế độ sáng (light mode)** hoàn chỉnh (thêm 2026-08-03/19): `data-theme` trên `<html>`, token riêng, đã vá contrast WCAG AA. Mọi component mới phải đúng ở cả hai theme; dùng CSS var, không hardcode hex.
- Lỗi Tailwind từng gặp: modifier opacity trên màu CSS-var (vd `bg-[var(--x)]/10`) biên dịch thành không có gì → dùng `color-mix(in srgb, var(--x) 10%, transparent)` (sửa 2026-08-20).
- Nền "dải ngân hà" (starfield) dùng kỹ thuật `box-shadow` với toạ độ **`vw`/`vh`**, không dùng px cố định (bug 2026-09-06 và 09-09: dải sao chỉ phủ ~2000px đầu trên màn hình rộng). Nếu thêm starfield ở chỗ khác, dùng `vw/vh` và `translateY(-100vh)` cho vòng lặp.
- Kích thước chữ: `tailwind.config.mjs` đã nâng `body`/`small`/`sm`/`base`. `xs` giữ nguyên (dành cho nhãn/eyebrow chữ hoa).
- Animation: theo `animation-system.md` (3 loại: ambient/entrance/interaction; tôn trọng `prefers-reduced-motion`; không scroll-fade mọi thứ).
- DealMakers: bảng màu gold/emerald, font display Fraunces, class tiền tố `dm-*`, `--dm-*`.

---

## 8. DEALMAKERS' CLUB (microsite)

- **Là gì:** chương trình "F-Matching Season 3": mạng lưới Founder/Investor/Exchange/Web3 builder đã xác thực, giới thiệu chiến lược. Fintech24h là **Official Capital Partner Season 3**. Có mục Last Season (SS2) partners, Media Partners, Capital/Solution/Media partner tracks, bảng giá gói, FAQ, Members directory, Community Activity live.
- **Đa ngôn ngữ:** resolver `getSS3Content(locale)` / `getChrome(locale)` (`src/data/dealmakers/content.ts`, `chrome.ts`). Dữ liệu: `ss3.ts` (en), `ss3.ar.ts`, `ss3.zh.ts`. Thêm ngôn ngữ = thêm file dữ liệu + page + mục `chrome`. **Sửa copy EN phải sửa bản dịch tương ứng** (luật 0.3.6). Layout Ả Rập **không** phản chiếu cấu trúc, chỉ RTL chữ.
- **Mùa:** `src/data/dealmakers/seasons.ts` (hiện chỉ `ss3` active). Mùa mới = thêm entry + `ssN.ts` + `pages/dealmakers/ssN/index.astro`.
- **Members Directory:** `members.ts` sinh từ site nguồn bằng `node scripts/dealmakers-members-scraper/run.mjs` (ghi đè hoàn toàn; sửa tay thì mất khi chạy lại). Xem README ở đó.
- **Community Activity (live):** Worker `workers/dealmakers-community` nhận webhook Telegram, lưu **chỉ** metadata (tên hiển thị, username, thời điểm; không lưu nội dung tin nhắn) vào D1; frontend `CommunityActivity.tsx` poll `PUBLIC_DEALMAKERS_PULSE_API_URL` mỗi 60s. Có "role note" cho vài thành viên (Vincent Nguyen, JAYC, Tracy Ho...), mascot nội bộ (Mr Cá, Mr Bông) hiển thị hàng riêng. Chưa có tin nhắn thì hiển thị trạng thái "setup" trung thực, không làm giả hoạt động.
- **Layout độc lập:** `DealMakersLayout.astro` là `<html>` riêng, có JSON-LD Organization riêng, banner cookie riêng, starfield riêng + spotlight theo con trỏ.
- Danh sách partner (capital/media/solution) nằm trong `ss3*.ts` + `public/dealmakers/partners/`; thêm/sửa partner = sửa dữ liệu + thêm logo; logo thường link ra X/website của partner.

---

## 9. SEO

- Bắt buộc mỗi trang: 1 `<h1>`, `<title>`+description riêng, canonical đúng, JSON-LD phù hợp (Organization toàn site, BlogPosting cho bài, FAQPage cho trang có FAQ, BreadcrumbList, Service cho trang dịch vụ, Person cho author). Ảnh luôn có `alt`/`width`/`height`.
- `robots.txt` chặn `/wp-admin/` và `/wp-json/` cho crawler.
- **Redirect/canonical** (đã vá sau sự cố GSC 08/2026): `www`→apex, http→https (cần bật "Always Use HTTPS" trong Cloudflare Dashboard), `HOME.html`, `?paged=N`, URL WordPress cũ `/{slug}` → `/blog/{slug}`, `/service-post/*`, `/category/*`. 404 phải là **404 thật** (không soft-404).
- **Sitemap:** `sitemap-index.xml` + `sitemap-0.xml` (build, tĩnh) và `sitemap-blog.xml` + `rss.xml` (SSR mỗi request, không bao giờ trả rỗng, hỗ trợ HEAD).
- **IndexNow:** gửi tự động ở `postbuild`. **Hiện đang trả HTTP 403** (xem Mục 13).
- **Pillar pages** (09/2026): 3 trang thị trường, cross-link FAQ chéo nhau, OG image riêng (`public/og-*.png`).
- **Blog archive:** phân trang `/blog/page/N`, category, author; case-studies ẩn (`noindex`) cho tới khi có dữ liệu thật.
- Đã từng có lỗi GSC: JSON-LD hỏng trong thân bài (đã vá bằng `stripEmbeddedJsonLd`), duplicate canonical trailing-slash (đã vá), `origin.fintech24h.com` bị lộ công khai.
- **Trang dịch vụ (10/2026):** 7 trang `/services/*` + hub viết lại theo `docs/seo/services-audit-2026-10-22.md`: H1 từ khoá đứng trước, KHÔNG số liệu case/logo báo/cam kết kết quả, FAQ 8–10 câu, schema qua `src/lib/serviceSchema.ts` (`buildServiceSchema`, `buildFaqSchema`). `custom-solutions` giờ là trang "Crypto & Web3 Go-To-Market". Mọi bài blog có khung "Related service" (`src/lib/relatedService.ts` chọn trang dịch vụ theo slug/tiêu đề, render trong `BlogLayout`). Bài blog "agency" cũ giữ nguyên, không 301 (quyết định chủ dự án).
- `docs/toplist-audit/` có khảo sát 447 bài để làm kế hoạch gộp/redirect toplist (giai đoạn 1 của một dự án SEO; các giai đoạn sau chưa thực hiện).

---

## 10. HIỆU NĂNG & TRUY CẬP

- Mục tiêu Lighthouse ≥ 95. Đã làm: bỏ React Navbar (thay `NavbarFast.astro`, cùng thiết kế), bỏ GSAP khỏi critical path, GA4 qua Partytown, ảnh WebP/width-height, font preconnect.
- `NavbarReact.tsx` và `Navbar.astro` là code cũ không còn được `BaseLayout` dùng (chỉ `NavbarFast` được import). Đừng xoá khi chưa hỏi (chủ dự án ưu tiên giữ nguyên hiển thị).
- Light mode + contrast AA là yêu cầu, không phải tùy chọn.

---

## 11. BẢO MẬT & LỊCH SỬ SỰ CỐ

| Thời điểm | Sự cố | Trạng thái |
|---|---|---|
| 2026-07-04 | Bot flood ~552k req/ngày brute-force `wp-login.php` đốt quota Workers Free → `wp-proxy` ngừng → wp-admin/wp-json/ảnh 404. Đã tạo 2 rule Cloudflare (rate-limit + WAF chặn HTTP/1.x vào wp-login/xmlrpc/wp-json). Nghi backdoor PHP tái nhiễm + email lạ trong GSC | Rule đã tạo. Nguồn nhiễm chưa kết luận |
| 2026-07-05 | Chuỗi 3 lỗi deploy/WordPress (thiếu `wrangler.jsonc`, thiếu `.assetsignore`, lỗi 522 do hop Worker-to-Worker) | Đã sửa, tài liệu ở `DEPLOYMENT.md` |
| 2026-08-26/09-03 | GSC redirect validation fail; `run_worker_first` làm `sitemap-index.xml` 404 → đã revert | Đã sửa (`html_handling` + wrangler ^4) |
| 2026-09-12→18 | **102 bài casino/cá cược** chèn vào WordPress dưới user `admin` (backdate 09/2025). Bằng chứng ở `docs/security/2026-09-casino-spam-incident.md`; đã xoá 19–20/09; Astro chặn render; plugin spam-guard; báo cáo origin-lock (kết luận: khoá origin **không** chặn được vụ này, nguyên nhân vẫn là credential admin/Application Password) | Đã dọn bài; **nguồn credential chưa được xác minh hoàn toàn** |

**Biện pháp đang có:** rule Cloudflare ở trên; `fintech24h-spam-guard` mu-plugin (5 rule A–E, bài khả nghi bị đưa về draft + email admin); Astro lọc spam; `docs/security/waf-and-spam-guard-setup.md` (rule WAF theo UA bot Chrome/124 & Firefox/133 + hướng dẫn cài plugin); Telegram blog-monitor.

**Việc bảo mật chủ dự án phải tự làm (AI không có quyền):** thu hồi Application Password nghi ngờ (vd tên `Autocontent11092026`), đổi mật khẩu/2FA admin, tắt `xmlrpc.php`, rà `wp user list`, rà GSC owners, kiểm tra log VPS Studio. Prompt điều tra Content Studio: `docs/security/prompt-content-studio.md`.

---

## 12. WORKER & PLUGIN: HỢP ĐỒNG TÓM TẮT

| Thành phần | Việc làm | Lưu ý bắt buộc |
|---|---|---|
| `fintech24h-wp-proxy` | Proxy `/wp-admin`, `/wp-login*`, `/wp-json`, `/wp-content`, `/wp-includes`, `/wp-cron.php` sang `origin.fintech24h.com` (gửi `Host: fintech24h.com`, viết lại `Location`/cookie) | **Cấm** dùng `cf.resolveOverride` (Enterprise-only, bị bỏ qua âm thầm). Cấm tạo subdomain mới. Đọc `INCIDENT-README.md` trước khi sửa |
| `fintech24h-blog-monitor` | Cron 2h: `/blog` không được chứa tiêu đề `MOCK_POSTS`, phải có tiêu đề bài thật; lỗi → Telegram | Nếu đổi `MOCK_POSTS` hoặc markup tiêu đề bài ở `blog/index.astro` phải cập nhật `worker.js`. Deploy: `npx wrangler deploy --config workers/blog-monitor/wrangler.toml` |
| `fintech24h-dealmakers-community` | Telegram webhook → D1; API `/v1/pulse`; `/telegram/seed-admins` | Secrets: `TELEGRAM_WEBHOOK_SECRET`, `TELEGRAM_CHAT_ID`, `TELEGRAM_BOT_TOKEN`, `ADMIN_SEED_SECRET`. README có lệnh cài |
| `fintech24h-spam-guard` (WP mu-plugin) | Quarantine bài spam lúc publish | Cài tay vào `wp-content/mu-plugins/`; có test ở `tests/` |
| `fintech24h-team-directory` (WP plugin) | CPT `team_member` (+ Ecosystem Links), 1 route GET công khai | Chỉ đọc; allowlist domain cho LinkedIn/Telegram/Instagram. Phục vụ `/verify-members` |

3 Worker độc lập (`wrangler.jsonc` gốc, `wp-proxy/wrangler.toml`, `blog-monitor/wrangler.toml`, `dealmakers-community/wrangler.toml`): đừng nhầm config khi deploy.

---

## 13. VIỆC CÒN DỞ / RỦI RO ĐÃ BIẾT (AI cập nhật mục này khi xử lý xong)

**Cần chủ dự án làm (ngoài tầm AI):**
1. **WordPress thiếu CPT `case-study`** (endpoint `/wp-json/wp/v2/case-study` trả 404) → `/case-studies/` đang `noindex` có chủ đích. Đăng ký lại CPT thì tự hết.
2. ~~**`origin.fintech24h.com` truy cập công khai**~~ — kiểm 2026-10-21: `http(s)://origin.fintech24h.com/` đã trả **301 → `https://fintech24h.com/`** (LiteSpeed); request có `Host: fintech24h.com` (SSR/wp-proxy) vẫn 200. Lưu ý: `/wp-login.php` trên origin có còn vào thẳng được hay không thì chưa kiểm lại.
3. **Google Apps Script có trigger "On open" rác** gọi hàm không tồn tại `sendToTelegram` → mail báo lỗi mỗi lần mở Sheet "Connect Form Website". Xoá trigger đó ở Apps Script → Triggers (hàm thật là `sendTelegram`, gọi từ `doPost`). Form vẫn hoạt động bình thường.
4. **Apps Script live giữ token Telegram trong source** thay vì Script Properties. Nên chuyển sang `PropertiesService` (cần sửa script live + test lại).
5. **Dọn các dòng TEST** còn sót trong 2 sheet DealMakers.
6. **Bảo mật WordPress** theo Mục 11 (Application Password, xmlrpc, 2FA, rà user).
7. Bật/giữ "Always Use HTTPS" trong Cloudflare Dashboard (phần HTTP→HTTPS của sửa redirect phụ thuộc vào đó).

**Kỹ thuật chưa xử lý:**
- **Kiểm tra code:** thư mục `Fintech24h-csp/` (untracked, của phiên khác) có `dist/` nên `npx astro check` báo lỗi giả trong đó; chỉ xét lỗi dưới `src/`. `astro check` không bắt lỗi cú pháp chuỗi trong `.ts` dùng ở trang tĩnh, nên luôn `npx astro build` trước khi push.
- **Ảnh hotlink hỏng trong bài WP:** 61 ảnh lấy từ site khác (bị xoá ở nguồn/chặn hotlink) trong 45 bài, danh sách ở `docs/broken-external-images.csv`. Frontend đã ẩn ảnh hỏng, nhưng muốn hiện lại phải tải ảnh lên Media WordPress và thay link (việc của chủ dự án/biên tập). Bài `reality-of-synthetic-data-in-market-research-versus-common-misconceptions` có ảnh từ collidu.com kèm header `Link: rel=preload as=style` → CSP chặn CSS của họ (ảnh vẫn hiện, lỗi console vô hại; hết khi tải ảnh lên WP).
- Partytown còn lỗi console ngắt quãng `<id>.d not found` (Partytown tự báo khi GA gọi tới đối tượng đã mất); vô hại, chưa có bản sửa upstream.
- **Header bảo mật / CSP (cập nhật 2026-10-22):** CSP **không còn `'unsafe-inline'` trong `script-src`**. Trang tĩnh: `public/_headers` có placeholder `__CSP_SCRIPT_HASHES__`, được `scripts/csp-hashes.mjs` (hook `astro:build:done` trong `astro.config.mjs`) thay bằng sha256 của mọi `<script>` inline trong `dist/**/*.html`; build **fail** nếu thiếu placeholder hoặc dòng `_headers` > 2.000 ký tự. Trang SSR: `src/lib/securityHeaders.ts` tạo nonce mỗi request, `HTMLRewriter` gắn nonce cho mọi `<script>` **trừ** trong `[data-cms-content]` (HTML WordPress: `BlogLayout`, `case-studies/[slug]`, tiêu đề ở author). Danh sách directive phải giữ giống nhau ở 2 nơi; khác duy nhất `img-src` (SSR cho `https:` vì bài WP hotlink ảnh). HSTS không `includeSubDomains` (autodiscover.fintech24h.com không có HTTPS). `style-src` vẫn `'unsafe-inline'` (React/framer-motion style attr, `<style>` của Astro, ~320 `style=` trong bài WP).
- **Viết script mới:** dùng `<script>` thường (Astro xử lý thành file `/_assets/*.js`, `assetsInlineLimit: 0`). Tránh `is:inline`/`define:vars` (mỗi cái thêm 1 hash; truyền dữ liệu bằng `<script type="application/json">` như `ServicesGrid`/`custom-solutions`). Không dùng thuộc tính `onclick=`/`onload=` (CSP chặn). Font Google tải async qua `components/ui/AsyncStylesheet.astro`.
- ~~`/author/phat-vo` thỉnh thoảng 404~~: đã sửa 2026-10-22 (memo danh sách tác giả + fallback tài khoản Phat Vo, xem nhật ký).
- `npm run build` → `postbuild` IndexNow luôn nhận **HTTP 403 `UserForbiddedToAccessSite`** (đã quan sát nhiều lần). Cần kiểm tra key file/`keyLocation` có truy cập được từ phía IndexNow, hoặc IP build bị chặn. Không làm hỏng build (script luôn exit 0).
- Lúc build, một số call WP trả 4xx (`/case-study` 404, đôi khi `/posts` 400/403 ở môi trường build); site vẫn build được vì các trang SSR fetch lúc request.
- Khuyến nghị cũ: ảnh bài viết hotlink về `wp-content` (qua wp-proxy) → nên host ảnh trong build hoặc R2 để không phụ thuộc quota Worker.
- `CLAUDE.md`/`AGENTS.md` mục 2 và "Hosting/CI/CD" đã lỗi thời so với thực tế (Mục 2 file này là nguồn đúng).
- Ghi chú wrangler: một lần `npx wrangler deployments list --name fintech24h-blog-monitor` ngày 2026-10-07 trả danh sách permission thay vì danh sách deploy (có thể phiên đăng nhập wrangler hết hạn hoặc sai tài khoản). Chưa xác minh trạng thái thật của blog-monitor trong phiên này.

---

## 14. CÁC "ĐỪNG" QUAN TRỌNG (tổng hợp từ sự cố)

```
❌ Xoá/đổi wrangler.jsonc (name, thêm "routes", bỏ html_handling), hoặc xoá public/.assetsignore
❌ Bật lại run_worker_first (làm sitemap-index.xml 404 do catch-all [...path].astro)
❌ Đổi WP_API_BASE về https://fintech24h.com/wp-json/... (lỗi 522)
❌ Dùng cf.resolveOverride; tạo subdomain mới; xoá Worker fintech24h-wp-proxy
❌ Trả lại mock data ở production; bỏ stripEmbeddedJsonLd
❌ Hardcode toạ độ px cho starfield; thu nhỏ lại chữ; thêm em-dash vào nội dung
❌ Dùng chung layout/CSS/màu của site chính trong /dealmakers/*
❌ Tạo deployment Apps Script mới (đổi URL /exec); đoán/viết đè code Apps Script
❌ Báo "đã xong" khi mới thấy build xanh: luôn `npx wrangler deployments list --name fintech24h-website` + curl live
❌ `git add -A` khi repo có thay đổi của AI/phiên khác; commit/push khi chưa được yêu cầu
❌ Đặt file xác thực (IndexNow, v.v.) ở WordPress: gốc domain thuộc Astro Worker, đặt vào public/
❌ Ghi secret (token, mật khẩu, Application Password) vào repo hoặc file này
❌ Thêm 'unsafe-eval' hoặc 'unsafe-inline' (script-src) vào CSP; sửa CSP ở public/_headers mà quên src/lib/securityHeaders.ts (hoặc ngược lại); xoá placeholder __CSP_SCRIPT_HASHES__; dùng onclick=/onload= trong HTML
❌ Dùng `@config` (Tailwind config riêng) trong một file CSS: trên Cloudflare build nó lan sang CSS site chính và làm vỡ toàn site (sự cố 2026-10-22)
❌ Đặt [data-dm-reveal] về opacity: 0 (0.01 là cố ý, để H1 hero được tính LCP); xoá các @font-face "... Fallback" trong dealmakers.css (chống CLS)
❌ Viết cú pháp TypeScript (`x: T`) trong `<script>` nằm trong `{cond && (...)}` (vd. cuối BlogLayout.astro): Astro không bóc type → JS lỗi; muốn qua `astro check` thì viết code để TS tự suy kiểu
❌ Đổi lại byline: mọi tài khoản WP không khớp thành viên team.ts PHẢI hiện "Phat Vo" (isPhatVoWpAuthor trong wordpress.ts)
```

Ngoài ra: kiểm preview local được vì `middleware.ts` đã bỏ qua `localhost`; nhưng Browser pane của một số công cụ AI từng cache 301 cũ của `localhost:4321` và bị đẩy về production. Nếu preview cứ nhảy về fintech24h.com, kiểm bằng `curl http://localhost:4321/` để xác định lỗi nằm ở công cụ chứ không ở code.

---

## 15. LỆNH THƯỜNG DÙNG

```bash
npm run dev                          # dev server (localhost:4321)
npm run build                        # build + postbuild IndexNow
npx astro check                      # kiểm TypeScript (có vài lỗi cũ ở ServicesGrid/TrustBar nếu chưa vá)
npx wrangler deployments list --name fintech24h-website      # xác nhận deploy mới
npx wrangler tail fintech24h-website --format pretty         # log runtime (tên Worker là tham số vị trí)
curl -sIL https://fintech24h.com/<path>                      # kiểm redirect/canonical
curl -sL https://fintech24h.com/blog | grep -o '<h2 class="font-display[^>]*>[^<]*' | head   # blog có bài thật không
```

---

## 16. NHẬT KÝ THAY ĐỔI (APPEND-ONLY, mục mới nhất xếp CUỐI)

> Phần "Lịch sử trước 2026-10-07" được dựng lại từ git log (301 commit) và các phiên làm việc. Từ 2026-10-07 trở đi mỗi ngày làm việc phải có 1 mục theo mẫu ở Mục 0.1.

### Lịch sử trước 2026-10-07 (tóm tắt theo giai đoạn)

- **2026-06-26 → 06-30: Dựng site.** Khởi tạo Astro 4 + Tailwind + design tokens; redesign hero (starfield parallax, sheen text), TrustBar marquee logo, ServicesGrid bento, GlobalNetwork (bản đồ + cờ), ProcessSection, FAQ 15 câu, 6 trang dịch vụ mỗi trang một phong cách riêng, form "liquid glass", BlogHighlight, trang 404 phong cách cyberpunk, JSON-LD cơ bản. Dựng pipeline lead: form → Google Apps Script (Sheet + Telegram). Dựng `wp-proxy` Worker; sửa viết lại `Set-Cookie` domain để đăng nhập wp-admin được.
- **2026-07-01/02: Hiệu năng & SEO nền.** Thay NavbarReact bằng `NavbarFast.astro` (0 bundle React), bỏ GSAP khỏi critical path (CSS + IntersectionObserver), WebP, Partytown cho GA4, RSS + sitemap + schema audit, RFC 8288 Link headers + API catalog + `auth.md`, GA4, redesign PR/AI/BD mockups, trang blog mới, sửa cờ bản đồ bằng phép chiếu equirectangular.
- **2026-07-04/05: Sự cố lớn.** Bot flood (Mục 11). Thêm Privacy/Terms. Chuyển sang `hybrid` + SSR cho blog; xử lý 3 lỗi deploy (`wrangler.jsonc`, `.assetsignore`, lỗi 522 → fetch thẳng origin); cache Workers Cache API (fresh 180s / stale 24h→7 ngày); ẩn blog khi lỗi; thêm `fintech24h-blog-monitor`; viết `DEPLOYMENT.md` + `INCIDENT-README.md` làm lan can chống sửa sai.
- **2026-07-06 → 07-17:** About page (HUD, core values, avatars), mobile menu liquid glass, mọi CTA "Get proposal" → `/contact`, Careers (2 vị trí, form có CV, webhook riêng), Custom Solutions, authors động + trang Phat Vo (Person schema), 301 URL WordPress cũ.
- **2026-07-19: SEO hardening.** Sitemap blog động, bỏ query khỏi canonical + 301 param legacy, 404 thật thay soft-404, 404 author rỗng, "Countries" 6 → 12+, "honest-metrics pass".
- **2026-08-02 → 08-19:** Bỏ mock fallback (fail-closed), canonical hoá URL, redirect HTTP→HTTPS, sidebar TOC + CTA cho bài blog (làm lại nhiều lần: sticky bằng JS), sửa entity HTML lộ chữ, **light mode toàn site** + sửa contrast WCAG AA.
- **2026-08-19 → 09-09: DealMakers' Club SS3.** Landing → microsite độc lập (EN), copy, logo thật, Apply form + Telegram Join form (2 pipeline Apps Script riêng), SEO (Offer/Service schema, 301 `/dealmakers/`), OG image, starfield + spotlight, mobile nav, cookie banner, **Community Activity** live (Telegram → D1), sửa starfield 2000px, nâng cỡ chữ, thêm team (Mr Cá, Mr Bông, avatars 2026/09).
- **2026-08-20/23/24:** Sửa lỗi Tailwind opacity với CSS var; cookie consent GDPR opt-in; Calendly gate bằng click; checkbox marketing opt-in.
- **2026-08-26 → 09-03: Sự cố GSC redirect.** Gom www/http về 1 hop 301; sửa `<title>` dùng tiêu đề AIOSEO; phát hiện cần ghim wrangler ^4; `run_worker_first` làm sitemap 404 → revert khẩn; thêm IndexNow tự động ở postbuild.
- **2026-09-14: Verify Members & Members Directory.** `/verify-members` + plugin `fintech24h-team-directory` (v1.1.x), thư viện member xuyên mùa + scraper, popup chia sẻ thẻ mời.
- **2026-09-15/17/18: DealMakers mở rộng.** Capital/Solution/Media partner tracks + trang partner-benefits, gói Solution Partner, **bản Ả Rập (RTL)** và **bản Trung giản thể (zh)** + dropdown ngôn ngữ, thêm nhiều Media Partner (BD Ventures, Unity Hub, BD GemX, Captain Capital, Atok, The Crypto Hype).
- **2026-09-19 → 09-24: Sự cố spam casino.** Chặn render/list/RSS/sitemap, sitemap + RSS SSR không bao giờ rỗng, plugin `fintech24h-spam-guard` v1.0→1.1.1, báo cáo origin-lock, tài liệu sự cố; sửa `/author/phat-vo` 404, phân trang blog/category/author, ẩn case-studies, **sửa 11 lỗi `astro check`**, đồng bộ Apps Script live + thêm nhánh Job Application.
- **2026-09-24 → 09-29: SEO.** Củng cố archive blog, metadata bài/sitemap; 3 pillar pages (Vietnam, Singapore, Dubai) + OG riêng + FAQ cross-link.
- **2026-09-28 → 10-02:** Làm lại trang partner-benefits SS3, thêm partner SS2 (Giakaa Capital, Jet Capital, Victus Global, X Founders, DTE Ventures), tinh chỉnh kích thước logo.

### 2026-09-06 → 2026-09-09 (các phiên có AI tham gia; ghi chi tiết)

- **Starfield trang chủ** (`HeroSection.astro`): toạ độ sao đổi từ px (0–2000) sang `vw/vh`, vòng lặp `translateY(-100vh)`. Lý do: màn hình >2000px mất sao nửa phải. Đã deploy & verify live ở 2560×1080.
- **Starfield DealMakers** (`DealMakersLayout.astro` + `dealmakers.css`): cùng lỗi, cùng cách sửa (2026-09-09). Đã verify live.
- **Cỡ chữ + em-dash** (2026-09-06): `tailwind.config.mjs` nâng `body`/`small`/`sm`/`base`; xoá em-dash khỏi copy hiển thị (data/services.ts, cookie banner, form disclaimers, KOL CTA, 5 trang dịch vụ, privacy/terms). Giữ nguyên em-dash trong comment và `<title>`. Đã deploy & verify responsive 375/768/1440/2560.
- **`middleware.ts`**: thêm bỏ qua canonicalization cho `localhost`/`127.0.0.1`/`*.local` (trước đó mọi request local bị 301 về production).
- **IndexNow key mới** `public/55651ac1b3f5cdeca8d79c377f97d303.txt` (cho SEO Content Studio). Phát hiện prompt đề xuất đặt ở WordPress là **sai kiến trúc** (gốc domain thuộc Astro Worker). Verify live: 200, `text/plain`, 32 byte, không BOM/newline.
- **JSON-LD hỏng trong thân bài** (GSC "Missing ',' or '}'"): thêm `stripEmbeddedJsonLd()` (`lib/utils.ts`) áp dụng cho `BlogLayout` + `case-studies/[slug]`, và `stripHtml()` xoá nội dung script/style. Verify live: còn 3 khối JSON-LD hợp lệ.
- **Chẩn đoán GSC (5 báo cáo):** canonical trailing-slash đã ổn từ sửa trước; `/case-studies/` noindex là chủ đích do thiếu CPT `case-study` trên WP; `origin.fintech24h.com` lộ công khai (rỗng).
- **Chẩn đoán mail Apps Script** "Script function not found: sendToTelegram": trigger "On open" rác trong Apps Script project, không thuộc code repo (Mục 13.3).
- **Việc dở:** xem Mục 13.

### 2026-10-07
- **Đã làm:** tạo `PROJECT_CONTEXT.md` (file này) làm hồ sơ tổng thể cho mọi AI; thêm chỉ thị "đọc file này đầu tiên + cập nhật nhật ký mỗi ngày" vào đầu `CLAUDE.md` và `AGENTS.md`; thêm memory trỏ tới file này.
- **Vì sao:** chủ dự án sắp đổi tài khoản AI, cần bất kỳ AI nào đọc lại là hiểu ngay dự án và những gì đã làm.
- **Trạng thái:** đã ghi file trên đĩa, **chưa commit** (chờ chủ dự án yêu cầu).
- **Việc còn lại / lưu ý cho AI sau:** mỗi ngày làm việc thêm 1 mục ở đây. Khi xử lý xong mục nào ở Mục 13 thì sửa mục đó. `CLAUDE.md`/`AGENTS.md` mục 2 còn lỗi thời (chưa sửa, vì chủ dự án chưa yêu cầu đổi nội dung các file luật đó).

### 2026-10-15
- **Đã làm:** rà soát bảo mật chỉ-đọc (không sửa code): đọc code, `npm audit`, và probe GET/HEAD công khai lên site live + origin. Không thay đổi file nào ngoài mục nhật ký này.
- **Vì sao:** chủ dự án yêu cầu kiểm tra bảo mật chi tiết.
- **Trạng thái:** chỉ báo cáo, chưa vá gì. Phát hiện chính: (1) các route SSR (`/`, `/blog/*`, 404) KHÔNG có header bảo mật/CSP vì `public/_headers` chỉ áp cho static asset; (2) `origin.fintech24h.com/wp-login.php` truy cập thẳng được (200), né WAF/rate-limit của zone, và wp-proxy xoá IP thật nên WP không chống brute-force theo IP; (3) `astro@4.16.19` + `@astrojs/cloudflare@11.2.0` dính advisory (critical/high, xem `npm audit`); (4) endpoint `/v1/pulse` công khai lộ Telegram user ID + username của admin group; (5) CSP có `unsafe-inline`/`unsafe-eval`; (6) Apps Script chỉ dùng `safeCell_` cho nhánh Job Application, các nhánh lead khác chưa chống formula injection; form lead không có CAPTCHA/rate limit.
- **Việc còn lại / lưu ý cho AI sau:** chờ chủ dự án chọn mục cần vá. Các probe `/_image` SSRF (403) và `/wp-json/wp/v2/users` (401) đều an toàn tại thời điểm kiểm tra.

### 2026-10-17
- **Đã làm:** tạo thư mục `R&D services/` (9 file markdown ngữ cảnh cho dự án claude.ai "R&D services" của chủ dự án: hướng dẫn, hồ sơ công ty, danh mục dịch vụ, ICP/thị trường, DealMakers, giọng thương hiệu, khung R&D, backlog ý tưởng, tóm tắt website). Thêm `R&D services/` vào `.gitignore` và `.git/info/exclude`.
- **Vì sao:** chủ dự án muốn có bộ ngữ cảnh tốt nhất cho dự án R&D, và yêu cầu thư mục đó KHÔNG được đưa lên git/deploy.
- **Trạng thái:** chỉ file local; đã xác minh `git check-ignore` bắt được thư mục. `.gitignore` đã sửa nhưng chưa commit.
- **Việc còn lại / lưu ý cho AI sau:** KHÔNG `git add` thư mục `R&D services/`. Các mục `[CẦN XÁC NHẬN]` trong file do chủ dự án điền. Dữ kiện trong thư mục lấy từ code/website, không có bí mật.

### 2026-10-19
- **Đã làm:** tạo thư mục `DealMakers content/` gồm `00_DAN_VAO_HUONG_DAN.md` (khối hướng dẫn dán vào ô Instructions của dự án claude.ai "DealMakers Fi24h Content": vai trò Content Lead, sản phẩm/giá SS3, loại nội dung, luật giọng văn, định dạng, trụ cột nội dung) và `01_Kien_thuc_DealMakers.md` (kiến thức chi tiết lấy từ `src/data/dealmakers/ss3.ts`: quyền lợi từng gói, ma trận, FAQ, đối tác đã xác nhận, mục `[CẦN XÁC NHẬN]`). Thêm `DealMakers content/` vào `.gitignore`.
- **Vì sao:** chủ dự án muốn tạo dự án viết content cho DealMakers, chỉ cần dán vào là hiểu việc.
- **Trạng thái:** chỉ file local, không deploy; `git check-ignore` đã bắt được thư mục. `.gitignore` sửa nhưng chưa commit. Lưu ý: file `R&D services/04_...` ghi "Fintech24h là Official Capital Partner SS3" là chưa chính xác; thực tế slot Capital Partner SS3 trên site vẫn là "Confirming soon".
- **Việc còn lại / lưu ý cho AI sau:** KHÔNG `git add` thư mục `DealMakers content/`. Chủ dự án điền mục 9 `[CẦN XÁC NHẬN]` trong file 01. Khi đổi giá/đối tác/gói trong `ss3.ts`, nên cập nhật file 01 theo.
- **Đã làm (bổ sung cùng ngày):** thêm media partner **Vooc Zone** (logo `wp-content/uploads/2026/10/Vooc-Zone.png`, link `https://www.vooczone.com/`) vào `mediaPartners` của `ss3.ts`, `ss3.ar.ts`, `ss3.zh.ts` (ngay sau The Crypto Hype); cập nhật danh sách trong `DealMakers content/` theo.
- **Trạng thái:** đã kiểm tra local (ô logo thứ 13 render, link mở tab mới đúng URL; ảnh trả 200). Đã commit `08f452e` (chỉ 3 file ss3*.ts), push main, **đã verify live** trên /dealmakers/ss3/, /ar/ss3/, /zh/ss3/ (logo tải được, link đúng). Lưu ý: lưới Media Partners giờ có 13 ô, hàng cuối chỉ 1 ô.

### 2026-10-21
- **Đã làm:** chẩn đoán 2 báo cáo GSC (chỉ probe bằng curl, không sửa code/hạ tầng). (1) "Đã lập chỉ mục nhưng không thể đọc nội dung" cho `http://origin.fintech24h.com/` (lần thu thập cuối 9/9/2026): hiện origin đã 301 → `https://fintech24h.com/` cho cả http/https, còn request có `Host: fintech24h.com` (SSR blog, wp-proxy) vẫn 200 → lỗi đã hết, GSC chỉ chưa thu thập lại. (2) "Bị chặn bằng robots.txt" cho `webmail.fintech24h.com/*` (Roundcube/cPanel webmail, đi qua Cloudflare): `robots.txt` của webmail là `Disallow: /` → đây là hành vi đúng mong muốn (trang đăng nhập webmail không nên lên Google), không phải lỗi.
- **Vì sao:** chủ dự án yêu cầu "fix 2 lỗi" trong GSC.
- **Trạng thái:** không cần thay đổi code. Việc cần làm nằm ở GSC (chủ dự án tự bấm).
- **Việc còn lại / lưu ý cho AI sau:** đừng bỏ `Disallow: /` của webmail và đừng mở webmail cho Google index. Lỗi origin chỉ cần GSC → "Xác thực bản sửa lỗi"/URL Inspection. Cập nhật Mục 13 mục 2 theo kết quả này.

### 2026-10-21
- **Đã làm:** thêm section **KOL Partners** dưới Media Partners trên `/dealmakers/ss3/` (+ `/ar/ss3/`, `/zh/ss3/`). Component mới `src/components/sections/dealmakers/KolPartners.astro`; dữ liệu `kolPartners` + `kolPartnerBenefits` + type `KolPartner`/`KolPlatform` trong `ss3.ts` (bản sao dữ liệu trong `ss3.ar.ts`, `ss3.zh.ts`); thêm lựa chọn "KOL Partner" (ar: "شريك KOL", zh: "KOL 合作伙伴") vào `interestOptions` để nút "Become a KOL Partner" điền sẵn form Apply. Bố cục: 1 thẻ Lead KOL (2×2 desktop) + thẻ nhỏ có ảnh, @handle, nhãn nền tảng (X/TG/YT...), tag chủ đề; `confirmed: false` hiện ô "Your spot". Hiện có 1 lead + 4 core, tất cả đều là placeholder.
- **Vì sao:** chủ dự án muốn có section KOL partner cho SS3. Mô hình đã chốt: **A, miễn phí, trao đổi như Media Partner** (chỉ có hồ sơ trên web + được chia sẻ trên social). Không hiển thị số follower trừ khi đã kiểm chứng và ghi ngày.
- **Trạng thái:** đã kiểm tra local: desktop, mobile 375px (không tràn ngang), bản ar/zh, nút CTA điền sẵn form ở cả 3 ngôn ngữ, console không có lỗi từ section mới (lỗi CORS /v1/pulse của CommunityActivity chỉ xảy ra trên localhost, có sẵn từ trước). Chủ dự án đã duyệt; commit `22698f4` (7 file của section), push main, **đã verify live** cả 3 trang en/ar/zh (section nằm ngay sau Media Partners, CTA điền sẵn "KOL Partner").
- **Việc còn lại / lưu ý cho AI sau:** chủ dự án sẽ gửi danh sách KOL (tên, handle, link nền tảng, ảnh, chủ đề, thị trường). Ảnh lưu ở `public/dealmakers/kol/` (vuông 400×400). Sửa ở `ss3.ts` thì phải sửa cả ar/zh. Chưa thêm KOL vào trang partner-benefits/ma trận quyền lợi.
- **Đã làm (bổ sung cùng ngày):** gắn **Web3Job** (https://web3job.work/) vào ô Solution Partner đầu tiên ở Hero (`heroPartners`, category `exchange`) cả en/ar/zh; đổi nhãn ô đó từ "Exchange Partner" thành "Solution Partner" (ar "شريك الحلول", zh "解决方案合作伙伴") vì Web3Job là nền tảng việc làm. Logo SVG tải về lưu ở `public/dealmakers/partners/web3job.svg` (CSP `img-src` không cho tải ảnh từ web3job.work). Tăng cỡ logo ô Solution ở Hero từ `h-5` lên `h-9 sm:h-10` cho đọc được.
- **Trạng thái:** chủ dự án đã duyệt; commit `5511175`, push main, **đã verify live** cả en/ar/zh (logo tải được từ CSP self, link đúng web3job.work).
- **Đã làm (bổ sung cùng ngày):** sửa lỗi sidebar bài blog (thẻ CTA "Get Proposal" + "On This Page") không còn ghim khi cuộn. Nguyên nhân: commit `20ff5e0` (feat: strengthen blog archive SEO) vô tình thêm lại 2 type annotation TypeScript (`id: string`, `e: MouseEvent`) vào script nằm trong `{hasToc && (...)}` của `src/layouts/BlogLayout.astro`. Script trong biểu thức điều kiện bị Astro coi là inline, không bóc TS → trình duyệt báo lỗi cú pháp, cả IIFE không chạy (đúng lỗi đã sửa ở `4264a96`). Đã bỏ 2 annotation.
- **Trạng thái:** đã kiểm tra local ở 1440px: script parse được (`node --check`), cuộn xuống thì `#sidebar-inner` chuyển sang `position: fixed; top: 128px`. Commit `c6215c0`, push main, **đã verify live** (HTML live không còn annotation). `wrangler deployments list` báo Authentication error [10000] (token wrangler local hết quyền), nên verify bằng curl.
- **Việc còn lại / lưu ý cho AI sau:** KHÔNG viết cú pháp TypeScript trong `<script>` cuối `BlogLayout.astro` (đã hỏng 2 lần). Sau khi push cần verify live trên 1 bài blog có TOC.
- **Đã làm (bổ sung cùng ngày):** (1) Tìm ra vì sao sidebar hỏng lại: `astro check` báo 2 lỗi `implicitly has an 'any' type` ở script đó, nên commit `20ff5e0` đã thêm lại annotation TS để `astro check` hết lỗi. Đã viết lại script (`Array.from(querySelectorAll('a[data-toc-link]'))`, `getAttribute('data-toc-link')`, `setActiveLink(id = '')`) để TS tự suy kiểu: `astro check` 0 lỗi, `node --check` OK, không cần annotation. Thêm comment cảnh báo trong script. (2) **Tác giả bài blog hiện "Editorfi24h / Contributor" thay vì Phat Vo.** Nguyên nhân: từ 2026-09-22 các bài "Top 10" được đăng bằng tài khoản WP thứ 3 **`Editorfi24h` (id 3, slug `editorfi24h`)**; code (không đổi từ 08/2026) chỉ đổi `admin` → Phat Vo, tài khoản khác hiện nguyên tên WP. Thống kê 100 bài mới nhất: admin (id 1) 73, Phat Vo (id 2, slug `phat`) 5, Editorfi24h (id 3) 22 (2026-09-22 → 10-17). Sửa: `getPostAuthor` dùng quy tắc mới, chỉ tài khoản khớp thành viên `team.ts` mới hiện tên thành viên đó, **mọi tài khoản khác đều hiện Phat Vo** (`isPhatVoWpAuthor`). `/author/editorfi24h` (và slug WP bất kỳ không thuộc team) 301 → `/author/phat-vo`; trang `/author/phat-vo` gom bài của mọi tài khoản đó (`getPhatVoAuthorIds`).
- **Vì sao:** chủ dự án yêu cầu tìm nguyên nhân + sửa để không bị lại (khi có tài khoản WP mới).
- **Trạng thái:** kiểm tra local: bài stablecoins hiện byline Phat Vo + JSON-LD author Phat Vo, không còn chữ "Editorfi24h"; `/author/phat-vo` 200, có bài của Editorfi24h; `/author/editorfi24h`, `/admin`, `/phat` (+`/page/2`) 301 → phat-vo. Commit `4f0d27b` (lúc đầu rơi nhầm vào nhánh `fix/ai-marketing-seo` của phiên khác vì dùng chung checkout; đã push riêng commit này lên main bằng `git push origin 4f0d27b:main`, fast-forward từ `da74386`). **Đã verify live:** bài stablecoins hiện Phat Vo, không còn "Editorfi24h"; `/author/editorfi24h` 301 → `/author/phat-vo`; trang phat-vo 200, có bài của Editorfi24h.
- **Việc còn lại / lưu ý cho AI sau:** muốn bài của 1 thành viên khác hiện đúng tên họ, thêm/sửa entry trong `src/data/team.ts` sao cho tên hiển thị WP hoặc slug WP khớp tên/tên đầu. **Chủ dự án xác nhận `Editorfi24h` là tài khoản hợp lệ**, tạo để lấy Application Password cho SEO Content Studio (`~/Public/Content Auto`) đăng bài tự động. KHÔNG xoá user này, cũng không đổi app password của nó. Studio đã viết sẵn bản sửa gửi `author: 2` (Phat Vo) khi tạo/sửa bài (chưa deploy bên Studio). Lưu ý: spam-guard Rule D giới hạn 4 bài mới/10 phút cho MỖI post_author, nên khi đó bài Studio và bài Phat đăng tay dùng chung giới hạn. Đổi post_author các bài cũ sang 2 là việc dọn dữ liệu, không bắt buộc (frontend đã hiện đúng), cần chủ dự án duyệt và sao lưu trước.
- **Đã làm (bổ sung cùng ngày, nhánh `fix/ai-marketing-seo`):** viết lại `/services/ai-marketing/` (chỉ sửa `src/pages/services/ai-marketing.astro` + thêm ảnh `public/og-ai-marketing.png` 1200×630). Định vị mới: DÙNG AI để vận hành marketing cho crypto/blockchain/Web3/fintech/AI startup, có người giám sát (KHÔNG phải AI SEO/GEO, dịch vụ đó sẽ có trang riêng `/services/ai-seo-geo/`). Title "Crypto & Blockchain AI Marketing Agency | Fintech24h" (52 ký tự), meta 154 ký tự, H1 hiện ra (trước là `sr-only`). Section mới: Hero (H1 + đoạn mở đầu, terminal chỉ còn trang trí `aria-hidden`), "Every project talks about AI...", 4 module (AI Community Support, Sentiment & Narrative Monitoring, Multilingual Content Engine, Retention Signal Analysis, mỗi module có "Human checkpoint"), "How we keep AI accountable" (thay bảng BENCHMARK_RESULTS), "How we work" 4 bước, "Where we work" (link 3 pillar), FAQ 10 câu (`<details>`). Xoá mọi số liệu chưa kiểm chứng/cụm hype/GPT-4, Claude 3. JSON-LD Service (alternateName, provider `@id` #organization, areaServed 6 nước) + FAQPage sinh từ chính mảng `faqs` + BreadcrumbList. Khối link sang `/services/ai-seo-geo/` nằm sau cờ `SHOW_AI_SEO_GEO_LINK = false` (đầu file): bật khi trang đó đã publish.
- **Trạng thái:** chủ dự án duyệt "deploy tất cả": commit `c95a7da` (2 file), fast-forward `main`, push `4f0d27b..c95a7da`. **Đã verify live** (~80s sau push): title mới, 1 H1, og:image `og-ai-marketing.png` 200, JSON-LD Service/FAQPage/Organization/BreadcrumbList, module + FAQ có trong HTML thô; GPTBot/ClaudeBot/PerplexityBot/Googlebot đều 200; robots.txt chỉ có `User-agent: *`, không chặn bot AI. Đã verify local: build 0 warning, `astro check` 0 lỗi, curl UA GPTBot thấy H1/module/FAQ/JSON-LD trong HTML thô, link nội bộ 200, dark/light/375px/reduced-motion ổn. Lighthouse mobile local (4 lần xen kẽ cũ/mới): cũ 92–93/97/82/100 → mới 99/100/82/100 (Perf/A11y/BP/SEO); LCP 3.2s → 1.7s; CLS 0 → ~0.014 (vẫn "Good"). Lưu ý: nhánh này đang chứa 2 commit của phiên khác (`da74386` CSP, `4f0d27b` byline Phat Vo) vì dùng chung checkout.
- **Việc còn lại / lưu ý cho AI sau:** `src/data/services.ts` (longDescription AI Marketing) vẫn còn "supercharge", "machine precision": nằm ngoài phạm vi, chờ chủ dự án duyệt. Nên đổi anchor text tới trang này thành "blockchain AI marketing"/"crypto AI marketing" ở trang chủ/ServicesGrid/blog (chưa làm).

### 2026-10-21 (header bảo mật + PageSpeed mobile DealMakers)
- **Đã làm:** (1) **Header bảo mật** (securityheaders.com chấm F vì trang chủ là SSR): `public/_headers` chỉ áp cho file tĩnh, trang do Worker render (`/`, `/blog/*`, author, trang quốc gia, 404, redirect) không có header nào. Thêm `src/lib/securityHeaders.ts` + bọc `src/middleware.ts` để gắn HSTS (`max-age=31536000`, không includeSubDomains), nosniff, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy, CSP. CSP mới cho cả tĩnh lẫn SSR: bỏ `'unsafe-eval'` và các host không dùng (js.hsforms.net, calendly script); thêm iframe YouTube/Vimeo/LinkedIn/X cho bài blog, `static.cloudflareinsights.com` (beacon Cloudflare Web Analytics trước đây bị CSP cũ chặn trên mọi trang tĩnh). Bỏ `haptic-feedback` khỏi Permissions-Policy (Chrome báo lỗi "Unrecognized feature"). Không thêm `interest-cohort` (cũng bị báo lỗi). Chạy Report-Only trước (commit `9ef540c`), quét 36 URL live bằng Puppeteer + console: 0 vi phạm mới → enforce (`da74386`). Cache-Control HTML: giữ nguyên (trang tĩnh đã `public, max-age=0, must-revalidate`; trang SSR `no-store` là cố ý để blog luôn mới). (2) **PageSpeed mobile `/dealmakers/ss3/`** (`98bbdda`): LCP mobile là chữ banner cookie (hiện sau 600 ms + 500 ms trượt) vì H1 hero bắt đầu ở `opacity: 0` nên Chrome không tính làm LCP → đổi `[data-dm-reveal]` thành `opacity: 0.01` (nhìn y hệt). Inline `consent.js` vào `DealMakersLayout` (bỏ 1 script chặn render, site chính vẫn dùng `/consent.js`). Thêm font dự phòng đã chỉnh metric (size-adjust/ascent/descent, tính bằng fontTools) cho Fraunces/Inter/JetBrains Mono → CLS khi đổi font 0.137 → 0.002.
- **Vì sao:** chủ dự án yêu cầu sửa điểm F của securityheaders.com và nâng mobile Performance trang SS3 lên 90+ mà không đổi thiết kế.
- **Trạng thái:** **đã deploy và verify live** (curl header cả trang SSR/tĩnh/asset; quét CSP 36 URL: chỉ còn 2 ảnh transparenttextures vốn bị chặn từ trước; form hydrate, Community Activity tải, GA consent default đúng thứ tự). Lighthouse 13.5 mobile chạy local trên máy chủ dự án với URL live: trước trung vị 73 (FCP 3.5 s, LCP 4.4 s), sau trung vị 92 (FCP 2.5 s, LCP 2.8 s, CLS 0.002); PSI API hết quota nên chưa có số PSI. Ảnh chụp cuối trước/sau giống hệt.
- **Việc còn lại / lưu ý cho AI sau:** chạy lại PageSpeed Insights (web) để lấy số chính thức. Checkout bị phiên khác chuyển sang nhánh `fix/ai-marketing-seo` giữa chừng: commit `da74386` được push thẳng `da74386:main` (fast-forward), KHÔNG kèm commit của nhánh đó. Trước khi commit luôn `git branch --show-current`. `wrangler` local đang đăng nhập sai tài khoản (Authentication error 10000) nên verify bằng curl.


### 2026-10-21 (anchor text + dọn copy AI Marketing trong data dùng chung)
- **Đã làm:** (1) `src/data/services.ts` entry `ai-marketing`: viết lại shortDescription/longDescription/features/benefits theo định vị mới (AI có người giám sát cho crypto/blockchain/Web3/fintech/AI startup), bỏ "supercharge", "machine precision", "Deep data scraping", "Hyper-personalized ... massive scale", "eliminate guesswork", "without scaling human headcount". Data này hiện ở bento trang chủ (`ServicesGrid.astro`: longDescription + features) và `/services/` (shortDescription + 3 feature đầu + metrics[0]). Trang `/services/ai-marketing/` KHÔNG đọc `services.ts` nên không bị ảnh hưởng. (2) 3 trang pillar: đổi tiêu đề mục AI (cũng là anchor text link tới `/services/ai-marketing/`) thành "Crypto AI Marketing" (Vietnam, Dubai) và "Blockchain AI Marketing" (Singapore), mô tả nói rõ "Human-supervised AI for community support, sentiment monitoring and content". Navbar/footer giữ "AI Marketing".
- **Trạng thái:** `astro check` 0 lỗi 0 warning; `astro build` 0 warning (chạy `npx astro build`, KHÔNG `npm run build` vì postbuild gửi IndexNow). Kiểm tra local 375px dark/light: không tràn ngang, không em-dash hiển thị. Chờ chủ dự án duyệt copy trước khi commit/push.
- **Việc còn lại / lưu ý cho AI sau:** nút CTA bento trang chủ vẫn là "Read Service Details" (chung cho 6 dịch vụ, không đổi để giữ thiết kế).

### 2026-10-22 (CSP không 'unsafe-inline' + tốc độ mobile DealMakers, đợt 2)
- **Đã làm:** (1) Bỏ `'unsafe-inline'` khỏi `script-src`: hash cho trang tĩnh (6 script inline còn lại: theme bootstrap, listener font async, consent DealMakers, snippet Partytown, 2 runtime island Astro), nonce cho SSR. Chuyển ~25 script `is:inline` sang script Astro xử lý (file ngoài, có `// @ts-nocheck` vì trước đây chưa từng type-check), `define:vars` → khối JSON, `map-test.html` → `map-test.js`, bỏ `onload="this.media='all'"`. Thêm `media-src 'self' https://fintech24h.com`. (2) Texture: tự host `stardust.png` vào `public/images/textures/` (giờ hiện ở /services/event-marketing/ như thiết kế gốc, theo lựa chọn của chủ dự án); `aged-paper.png` đã 404 ở nguồn nên bỏ div overlay (không đổi hiển thị). (3) CSS DealMakers: `@config` riêng → 147 KB → 47 KB (gzip 25 → 10 KB); computed style của mọi phần tử trên 9 trang DealMakers (en/ar/zh, mobile/desktop, mở menu/banner) giống hệt bản cũ.
- **Vì sao:** chủ dự án yêu cầu lên A+ securityheaders.com và mobile PSI 90+ cho /dealmakers/ss3/, làm trên preview trước.
- **Trạng thái:** preview bằng `wrangler versions upload` (token riêng, xem dưới) → Report-Only 0 vi phạm trên 36 URL → production Report-Only (`ccc53ff`) 0 vi phạm → enforce (`3a54529`), **đã verify live** 2026-10-22: quét 36 URL 0 vi phạm, menu/banner/form/island/font/embed X·LinkedIn·YouTube·Vimeo đều chạy. Form Apply to Join test 1 bản TEST từ local, chủ dự án xác nhận Telegram nhận được. Lighthouse local xen kẽ 6 cặp: production cũ trung vị 75 (FCP 3.8 s, LCP 4.6 s) → preview mới 87.5 (FCP 2.8 s, LCP 3.2 s); production sau deploy trung vị 90 (FCP 2.6 s, LCP 3.1 s, 6 lần). PSI API hết quota nên chưa có số PSI chính thức.
- **Việc còn lại / lưu ý cho AI sau:** wrangler cho dự án này dùng **API token riêng** trong `.env.cloudflare.local` (git bỏ qua, KHÔNG commit, KHÔNG in ra), vì `wrangler login` chung của máy là tài khoản thanhphattdc@gmail.com cho dự án khác. Chạy: `set -a; . ./.env.cloudflare.local; set +a; npx wrangler ...`. Token đã bị dán vào chat ngày 2026-10-22: nên Roll trên Cloudflare (My Profile → API Tokens → fintech24h-wrangler) rồi ghi lại. Hai lỗi có sẵn (`custom-solutions` DOMTokenList, `/author/phat-vo` 404) đã sửa ngày 2026-10-22 (xem nhật ký bên dưới).

### 2026-10-22 (SỰ CỐ: vỡ giao diện toàn site chính, đã khắc phục)
- **Đã làm:** sau deploy `3a54529`/`0a1c95c`, CSS chính `_slug_*.css` trên live chỉ còn 48 KB (đúng là ~155 KB) → menu mobile bung trên desktop, bố cục vỡ gần hết trang site chính. Nguyên nhân: thay đổi thu gọn CSS DealMakers (`@config "../../tailwind.dealmakers.config.mjs"` trong `dealmakers.css`, commit `d6719fa`) bị áp sang cả stylesheet site chính **khi build trên Cloudflare** (build local vẫn ra 155 KB nên không bắt được trước). Gỡ `@config` + xoá `tailwind.dealmakers.config.mjs` (commit `7dfda02`), deploy tay bằng `wrangler deploy` (token riêng) để khôi phục ngay, không chờ CI.
- **Vì sao:** chủ dự án báo site lỗi giao diện, cần sửa gấp.
- **Trạng thái:** **đã verify live**: mọi trang site chính dùng CSS 155 KB, DealMakers 147 KB (như trước đợt tối ưu); ảnh chụp trang chủ desktop/mobile bình thường; menu, banner cookie, dock dịch vụ, form, island chạy. CSP không 'unsafe-inline' (script-src) vẫn giữ nguyên. Hệ quả: mất phần giảm CSS DealMakers 147 → 47 KB (điểm mobile SS3 sẽ thấp hơn con số 90 đo trước đó).
- **Việc còn lại / lưu ý cho AI sau:** bài học: sau mỗi deploy phải kiểm tra **kích thước/nội dung CSS trên live**, không chỉ build local. Nếu muốn thu gọn CSS DealMakers lại, làm bằng cách khác (ví dụ purge riêng ở bước build rồi so kích thước CSS site chính trên preview `wrangler versions upload` trước khi push).

### 2026-10-22
- **Đã làm:** audit SEO 7 trang `/services/*` (chỉ đọc, không sửa code). Hỏi chủ dự án 8 câu định hướng; phân tích export GSC (2025-07-01 → 2026-10-19); phân tích đối thủ ICODA/NinjaPromo (+ Coinbound); audit code + HTML live. Báo cáo: `docs/seo/services-audit-2026-10-22.md` (bản đồ từ khoá, lỗi theo trang, kế hoạch 3 giai đoạn, 4 câu hỏi chờ quyết).
- **Vì sao:** chủ dự án muốn tối ưu toàn bộ trang dịch vụ cho SEO, nội dung, layout, animation.
- **Định hướng đã chốt:** tiếng Anh toàn cầu; H1 từ khoá đứng trước (mẫu trang AI Marketing); giữ phong cách từng trang, được thêm section và chỉnh animation; KHÔNG số liệu case; giữ 7 trang, viết sâu 1.800–2.500 chữ; phủ biến thể blockchain/crypto/Web3/fintech/NFT/DeFi. Không có Ahrefs.
- **Phát hiện chính:** 7 trang dịch vụ gần như không có hiển thị (~600 hiển thị, 4 click/16 tháng); nhu cầu rơi vào ~102 bài blog "agency" cũ (cannibalization); 6 URL `/service-post/*` trả 404; 5/7 H1 là slogan; CTA hero KOL/PR link về chính trang; Community/Custom/Event/BD có số liệu trái luật "không số"; PR có marquee logo báo chưa kiểm chứng; Custom render 55 thẻ dịch vụ chỉ bằng JS; `.reveal` làm H1 ẩn khi chưa chạy JS.
- **Trạng thái:** chỉ báo cáo (file mới chưa commit). Chưa sửa code.
- **Việc còn lại / lưu ý cho AI sau:** chờ chủ dự án trả lời 4 câu ở mục 6 của báo cáo và duyệt Giai đoạn 0 (sửa nhanh), rồi làm lại từng trang theo thứ tự PR → Community → KOL → Event → BD → Custom → AI → Hub.
- **Đã làm (bổ sung cùng ngày, Giai đoạn 0 của audit, chưa commit):** (1) `src/pages/[...path].astro`: thêm 301 cho 6 URL `/service-post/*` đang 404 (community-management-service, airdrop, seeding-shilling → community-growth; whitepaper-tokenomics → custom-solutions; video-marketing, website-seo-solutions → /services/). (2) `src/lib/serviceSchema.ts` mới (`buildServiceSchema`, `buildFaqSchema`, `stripTags`) theo mẫu trang AI; 5 trang KOL/PR/Community/Event/BD dùng helper này (Service có name, alternateName, areaServed 6 nước, provider `@id #organization`; FAQPage không còn HTML). (3) Title ≤ 60 và meta 150–160 ký tự, có từ khoá chính, cho 5 trang + meta hub. Breadcrumb PR: "PR & Media". (4) CTA hero `KolCtaSection`/`PrCtaSection`: khi `isHero` trỏ `/contact/` (trước link về chính trang), trang chủ vẫn link về trang dịch vụ. Mockup tờ báo PR không còn sinh H2/H3. (5) `.reveal` ở 5 trang + KolCtaSection: trạng thái ẩn nằm trong `@media (scripting: enabled)` và `opacity: 0.01` (không JS vẫn thấy nội dung, H1 vẫn được tính LCP); nhìn y hệt. (6) `global.css`: `:where(a, button, summary, [role=button], [tabindex]):focus-visible` viền cyan (specificity 0). (7) Link FAQ `hover:text-white` → `hover:text-[var(--text-primary)]` (sửa light theme). (8) Hub: tiêu đề thẻ thành link có từ khoá, link có `/` cuối.
- **Trạng thái:** `astro check` 0 lỗi, `astro build` OK; kiểm local: title/meta/schema trong HTML build đúng, CTA hero → /contact/, 6 redirect 301, URL lạ vẫn 404, focus ring hiện, console không lỗi, giao diện không đổi. **Chưa commit/deploy.**
- **Việc còn lại:** H1 từ khoá, bỏ số liệu (Community +500K, Custom KPI, Event, BD, hub `metrics[0]` từ `services.ts`), bỏ logo báo trang PR, thêm custom-solutions vào hub: làm ở Giai đoạn 1 khi viết lại từng trang (bắt đầu PR). Contrast `opacity-70` light theme (BD/Event/Custom) cũng để Giai đoạn 1.
- **Cập nhật cùng ngày:** Giai đoạn 0 đã commit `dd90016` (rebase lên `124f142` của phiên khác: CSP nonce/hash, sự cố CSS; chỉ xung đột nhật ký, đã giữ cả hai), push main, **đã verify live**: title mới, `/service-post/community-management-service/` 301 → community-growth, Service schema có `@id #organization`, CSS chính 155 KB.
- **Đã làm (Giai đoạn 1, trang PR, đã commit, deploy cùng commit này):** viết lại `src/pages/services/pr-media.astro` (~2.000 chữ): H1 "Blockchain & Crypto PR Agency" (slogan thành dòng phụ, chỉ khi `isHero`; trang chủ giữ bản cũ của `PrCtaSection`), bỏ marquee logo báo → dải phân loại tĩnh, thêm section định nghĩa, dịch vụ (8), bản đồ tầng báo (không nêu tên báo), quy trình 5 bước, theo loại dự án (có fintech), đo lường không số + ground rules, thị trường VN/SG/UAE (link pillar), dịch vụ liên quan + 3 bài blog, FAQ 10 câu. Animation: 1 entrance/section trên khối heading + gạch "rule-draw" vẽ 1 lần; bỏ reveal từng item và inline delay. Mockup báo: "Dominating Market Share" → "Earned, Not Bought".
- **Cập nhật cùng ngày:** trang PR commit `3ec1b58` (rebase lên `dde94ef` của phiên khác), push main, **đã verify live** (H1 mới, FAQPage 10 câu, không còn tên báo, CSS 156 KB, trang chủ giữ slogan cũ của PrCtaSection).
- **Đã làm (Giai đoạn 1, trang Community, đã commit + deploy):** viết lại `src/pages/services/community-growth.astro` (~1.800 chữ): H1 "Crypto & Web3 Community Management Agency" (slogan vào thẻ glass), bỏ stat "+500K / 24/7 / 6" → 3 thẻ kênh (Telegram, Discord, Quests & X) dùng token theme (sửa light theme), sóng SVG dùng `currentColor` = `--bg-secondary`. Section mới: định nghĩa, 9 dịch vụ, bảng Telegram vs Discord, theo loại dự án, đo sức khoẻ cộng đồng + ground rules, thị trường (link pillar), dịch vụ liên quan + 3 bài blog; FAQ 10 câu, danh sách kênh FAQ giờ là link nhảy tới câu hỏi thật. Animation: 1 entrance/section; bong bóng chat hiện lần lượt (trễ tối đa 0.45s), thanh LVL vẽ 1 lần.

### 2026-10-22 (sửa mọi lỗi còn lại sau đợt CSP)
- **Đã làm:** (1) `custom-solutions`: chuỗi `'text-[var(--text-secondary)] opacity-70'` truyền vào `classList` như MỘT token → `InvalidCharacterError`, tab phân khúc không cập nhật trạng thái; tách 2 token (tab chưa chọn giờ mờ đúng như lúc tải trang). (2) `/author/phat-vo` 404 ngắt quãng: `listPublishedAuthors` được memo 5 phút trong isolate (trước bị gọi 2 lần/request, ~7 call WP mỗi lần khi cache nguội), `getPhatVoAuthorIds` fallback `[1,2,3]`, trang dùng `PHAT_VO_WP_FALLBACK` khi users API lỗi. (3) Nội dung WP: `stripWpTocWidget` gỡ khối Easy TOC (vốn `display:none`, icon SVG có path lỗi → lỗi console ở 185 bài); `noReferrerForExternalImages` thêm `referrerpolicy="no-referrer"` cho ảnh ngoài; script trong `BlogLayout` ẩn ảnh/figure tải lỗi. (4) Partytown: `scripts/partytown-patch.mjs` (hook build) thêm kiểm tra tồn tại cho `I[s].T=` (lỗi "setting 'T'" khi tab đổi ẩn/hiện; chưa sửa upstream tới 1.0.1); `PartytownNonce.astro` đưa nonce trang vào `window.partytown.nonce` + `csp-hashes.mjs` hash cả thân `text/partytown` (và thân rỗng) để chế độ fallback của Partytown không bị CSP chặn GA.
- **Vì sao:** chủ dự án yêu cầu "sửa mọi lỗi" sau đợt kiểm tra toàn diện.
- **Trạng thái:** test trên preview `d723a8e8` (quét 31 trang tĩnh + 80 bài, tương tác, mô phỏng fallback Partytown: live cũ bị chặn, bản mới không), rồi `wrangler versions deploy` đúng version đã test và push `c48baf6`. **Đã verify live**: CSS chính 155 KB / DealMakers 147 KB, `cs_errors` rỗng, `/author/phat-vo` 8/8 lần 200, bài có ez-toc không còn khối đó.
- **Việc còn lại / lưu ý cho AI sau:** xem Mục 13 (ảnh hotlink hỏng cần tải lên WP). Khi nâng cấp `@astrojs/partytown`/Partytown, xem log build `[partytown-patch]`: nếu báo "pattern not found" thì kiểm tra lỗi 'T' upstream đã sửa chưa.

### 2026-10-22 (footer mới, light mode "Paper & Ink", Motion v2)
- **Đã làm:** (1) **Footer** (`Footer.astro`, `navigation.ts`): hàng trên = brand + HQ + social + 3 ô liên hệ (email, Telegram, discovery call); 5 cột link đều (Services, Company, Resources, Ecosystem, Markets có cờ, giữ chữ "Blockchain marketing agency" trong link); hàng cuối chỉ © + Privacy/Terms/Cookie; wordmark mờ cuối trang. `footerLinks.markets` mới, bỏ 3 link quốc gia khỏi `company`, bỏ "Book a discovery call" khỏi resources (đã có trong ô liên hệ). (2) **Light mode "Paper & Ink"** (`global.css`, chỉ `:root[data-theme='light']`): nền giấy `#f6f7f9`, thẻ trắng đặc, viền trung tính, chữ mực `#0b1220`, nhấn teal `#0b6f8c` + indigo `#4b36d1` (đều ≥ AA); chữ nhấn trong h2/h3 thành một màu teal (bỏ gradient teal→cam); `.sheen-text` hero bỏ dải trắng (trước làm mất nửa chữ "Marketing"); orb giảm. **Liquid glass chỉ cho lớp nổi**: nav, dropdown, cookie banner, nút ghost hero. (3) **Motion v2** (học nguyên tắc từ codeandchill.store, không chép thiết kế của họ): Tailwind `ease-out`/DEFAULT = `cubic-bezier(.2,.7,.2,1)`; reveal 22px + scale .985, quint 0.85s, stagger 80ms (tối đa 0.4s); viền/nền sáng theo con trỏ trên `.liquid-glass-premium`, `.btn-liquid-glass-card`, `[data-spotlight]` (thay vòng conic xoay); bấm nút `scale .97`; timeline quy trình tự vẽ theo cuộn (`[data-timeline]`, `--tl-progress`) + nút bước sáng khi tới. Tôn trọng `prefers-reduced-motion`. Màu dark mode không đổi.
- **Vì sao:** chủ dự án chê footer lệch/không hấp dẫn, light mode "quá xấu", muốn animation đẹp hơn như codeandchill.
- **Trạng thái:** test trên preview (`wrangler versions upload`), chủ dự án duyệt → `versions deploy` + push (`9f125c1` footer, `8f88ef5` light + motion). **Đã verify live**: CSS 160 KB, 0 lỗi/CSP trên 7 trang desktop+mobile, spotlight + timeline chạy.
- **Việc còn lại / lưu ý cho AI sau:** bước 2 light mode có thể làm: bản đồ thế giới (khối xám nặng) đổi sang nét chấm/viền, ô logo đối tác, chuyển tiếp sang các khối tối (PR/KOL). Script mới đặt trong `<script>` của `BaseLayout` (spotlight + timeline); thêm thẻ muốn có vệt sáng thì gắn `data-spotlight`.
- **Cập nhật cùng ngày (light mode lần 2):** chủ dự án vẫn chê "Paper & Ink" → làm trang demo 4 phương án (artifact riêng tư "Fintech24h Light Palettes", https://claude.ai/artifact/B4N2rXV9Kz3PsUin5WX37V) rồi áp **A · Glacier Glass** theo yêu cầu "đổi luôn" (commit `5879ec8`, đã `versions deploy` + push, **đã verify live**): nền `#e9f1f7` + aurora teal/indigo toàn trang (`html[data-theme='light'] body`), section `--bg-secondary` = kính trắng 50%, thẻ kính 62% có cạnh sáng, nhấn teal `#08708f` + indigo `#5b47e0` (≥ AA), chữ nhấn h2/h3 màu indigo **trừ** trong `[data-theme-surface='midnight']` (giữ gradient gốc). Nếu chủ dự án muốn B (Porcelain) hoặc C (Ink & Daylight), token có sẵn trong file demo.
- **Cập nhật cùng ngày (light mode lần 3, chốt):** chủ dự án chê tông tím-xanh là "rất AI", xem demo 4 hướng không tím (artifact "Fintech24h Light Palettes") rồi chọn **xanh + cam tráng gương** (demo riêng: https://claude.ai/artifact/6Uewc2tgDgAXtQYM88NzPB), yêu cầu cam sáng hơn và **giữ nguyên dark mode**. Commit `b0f09e5`, đã `versions deploy` + push, **đã verify live**. Light mode: `--accent-cyan` = xanh `#0b5fc0` (accent chính), `--accent-purple`/`--accent-warm` = cam `#c2410c` (chữ nhỏ, 4.8:1); nút chính cam sáng bóng `#f97316` với **chữ mực `#0b1a2e`** (6.2:1, chữ trắng chỉ 2.8:1); `--text-inverted` giữ trắng (dùng cho chữ trên nền xanh ở 4 chỗ). Hiệu ứng gương (chỉ light): `.sheen-text` chrome xanh + vệt sáng + `-webkit-box-reflect`; `[data-mirror]` trên 3 số liệu hero (có `margin-bottom` chừa chỗ cho bóng); `.logo-chip` phản chiếu; vệt sáng quét trên `.btn-liquid-glass-card` / `.liquid-glass-premium` khi hover. Firefox không hỗ trợ `box-reflect` (chỉ mất bóng, chữ vẫn đủ).
### 2026-10-22 (DealMakers: thêm Media Partner The Cryptonomist)
- **Đã làm:** thêm **The Cryptonomist** (logo `wp-content/uploads/2026/10/CRYPTONOMIST-LORO-WHITE.png`, link `https://cryptonomist.ch/`) vào `mediaPartners` của `ss3.ts`, `ss3.ar.ts`, `ss3.zh.ts` (ngay sau Vooc Zone). Lưới Media Partners giờ có 14 ô.
- **Vì sao:** chủ dự án yêu cầu thêm media partner cho DealMakers SS3.
- **Trạng thái:** chủ dự án đã duyệt; commit `9e55139` (chỉ 3 file ss3*.ts), push main, **đã verify live** cả en/ar/zh (logo tải được dưới CSP mới, link đúng).
- **Việc còn lại / lưu ý cho AI sau:** không có.

### 2026-10-23
- **Đã làm:** (1) trang Community: commit `dff96b2` (rebase lên `4f3a6ab`, light theme mới của phiên khác), push main, **đã verify live** (H1 mới, FAQPage 10 câu, không còn "+500K", CSS 163 KB; light theme mới hiển thị đúng). (2) **Giai đoạn 1, trang KOL (local, chưa commit):** viết lại `src/pages/services/kol-marketing.astro` (~1.800 chữ): H1 "Crypto KOL & Influencer Marketing Agency" (chỉ khi `isHero`; trang chủ giữ slogan cũ của `KolCtaSection`), section mới: định nghĩa, các loại KOL, cách kiểm tra KOL (what we check / red flags), quy trình 5 bước (đường timeline vẽ 1 lần), loại chiến dịch + nền tảng, theo loại dự án (có fintech), đo lường không số + ground rules + ghi chú disclosure (không phải tư vấn pháp lý), thị trường, liên quan + 3 bài blog, FAQ 10 câu. Bỏ "1M followers / 500K / 50% upfront / We guarantee reach, CTR". (3) `KolCtaSection`: 3 ảnh `i.pravatar.cc` (người lạ) → biểu tượng X / YouTube / Telegram trong cùng vòng node (áp dụng cả trang chủ); ambient chậm lại 7–10s, `pulse-ring` 6–8s; `#a78bfa` → `--accent-purple`. Bỏ `dns-prefetch` tới pravatar trong `BaseLayout` (không còn trang nào dùng).
- **Vì sao:** kế hoạch audit SEO dịch vụ (thứ tự PR → Community → KOL → ...), chủ dự án duyệt deploy từng trang.
- **Trạng thái:** KOL đã kiểm local (`astro check` 0 lỗi, console sạch, 375px không tràn, light theme ổn, trang chủ vẫn slogan cũ + biểu tượng mới), commit `c6c885d`, push main, **đã verify live** (không còn pravatar).
- **Việc còn lại / lưu ý cho AI sau:** CSP còn cho phép `i.pravatar.cc` trong `img-src` (vô hại, có thể gỡ sau). Tiếp theo: Event → BD → Custom → AI → Hub. Khi chụp màn hình kiểm tra, site có `scroll-behavior: smooth` và hiệu ứng chuyển trang, nên chờ ~2s hoặc đặt `scrollBehavior='auto'` trước khi chụp.

### 2026-10-23 (DealMakers: KOL Partner đầu tiên)
- **Đã làm:** thêm KOL **Thien Thien** (@Thienthien1305, https://x.com/Thienthien1305, Hà Nội) vào ô core đầu tiên của `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`. Chủ đề: BTC & ETH, Airdrops; thị trường Vietnam (dịch ar/zh). Ảnh đại diện lấy từ X (400×400) lưu ở `public/dealmakers/kol/thienthien1305.jpg` (CSP không cho tải ảnh từ pbs.twimg.com). Ô Lead KOL vẫn để trống.
- **Vì sao:** chủ dự án gửi KOL đầu tiên cho section KOL Partners.
- **Trạng thái:** đã kiểm tra local en/ar/zh (ảnh, tên, handle, tag, nút X mở tab mới). Không hiển thị số follower (theo luật chỉ hiện khi đã kiểm chứng + ghi ngày). Chủ dự án đã duyệt; commit `08e1be8`, push main, **đã verify live** en/ar/zh (ảnh tải được, link X đúng).
- **Việc còn lại / lưu ý cho AI sau:** cần xác nhận KOL đã đồng ý dùng ảnh/tên trên website.
- **Đã làm (bổ sung cùng ngày, thiết kế lại section KOL):** chủ dự án chê bản cũ (ô Lead 2×2 + ô vuông). Bỏ hẳn khái niệm Lead: mọi KOL ngang hàng. Card mới dạng **thẻ ngang** (ảnh tròn 56px, tên, @handle, tag thị trường xanh + tag chủ đề, icon X ở góc phải trên), lưới 3 cột desktop / 2 cột tablet / 1 cột mobile. `kolPartners` giờ chỉ chứa KOL đã xác nhận (bỏ `tier`, `quote`, `confirmed`, placeholder); component tự thêm ô "Your spot" cho đủ hàng 3 (mobile chỉ hiện 1 ô), ô trống bấm được → form Apply điền sẵn "KOL Partner". Sửa RTL cho chữ ô trống bản Ả Rập.
- **Trạng thái:** đã kiểm tra local 1440px, 1024px, mobile 375px (không tràn ngang), ar/zh, ô trống điền sẵn form. Chủ dự án đã duyệt; commit `3a3815f`, push main, **đã verify live** en/ar/zh (1 thẻ KOL + 2 ô trống, không còn Lead, không tràn ngang).

### 2026-10-23 (SEO dịch vụ: hoàn tất Event, BD, Custom, AI, Hub, link từ blog)
- **Đã làm (đều đã commit + push + verify live):** (1) Event `3278c6d`: H1 "Crypto & Web3 Event Marketing Agency", 10 dịch vụ, bảng định dạng theo mục tiêu, hub sự kiện châu Á/Trung Đông, đo lường + ground rules, FAQ 10; blur chỉ còn ở H1 hero, spotlight thở 10s, vé hiện lần lượt 1 lần. (2) BD `faea7cf`: H1 "Web3 & Crypto Business Development Agency", hero không còn ẩn (LCP), mockup bỏ "Tier 1"/"Proceed to Listing", thêm 8 dịch vụ, "what we commit to / what no honest agency can promise", checklist sẵn sàng niêm yết, FAQ 10. (3) Custom `a250a45`: đổi thành "Crypto & Web3 Go-To-Market Strategy" (URL giữ nguyên), 38 thẻ module + panel loại khách hàng render HTML tĩnh (trước sinh bằng JS), thẻ là `<button aria-pressed>`, bỏ toàn bộ KPI số, mỗi nhóm link về trang dịch vụ riêng, canvas chậm + dừng khi ngoài màn hình/reduced-motion, form RFP vẫn `submitLead('Custom Solutions RFP')` y như cũ. (4) AI `94cbaed`: thêm bảng "AI làm gì / người quyết gì", theo loại dự án, liên quan + blog; matrix 10–12s, delay gõ chữ ≤0,5s. (5) Hub + `services.ts` `4e76f38`: title "Blockchain & Crypto Marketing Services", thẻ thứ 7 Go-To-Market, section ngành (DeFi, NFT/GameFi, TGE, sàn, fintech, RWA, AI), giai đoạn, FAQ 6; `services.ts` (cũng hiện ở bento trang chủ) bỏ tên báo, "Top 20 CEXs", "Tier 1", "24/7", "massive", "Explosive", "200 outlets" (chỉ đổi chữ). (6) Blog `25ed3a2`: khung "Related service" sau thân bài, chọn trang theo `src/lib/relatedService.ts`; sidebar ghim vẫn chạy.
- **Vì sao:** chủ dự án yêu cầu làm hết kế hoạch audit SEO dịch vụ rồi mới dừng.
- **Trạng thái:** live 2026-10-23: 8 trang có H1 từ khoá, title 49–55 ký tự, meta 154–159, FAQPage (10/10/10/10/10/10/8/6), CSS chính 160 KB; bài `/blog/top-nft-marketing-agencies-...` có link về `/services/`.
- **Sự cố nhỏ trong phiên (đã xử lý):** (a) `git stash pop` lấy nhầm stash cũ của phiên khác (`BlogHighlight.astro` xung đột) → đã trả file về HEAD, stash gốc vẫn còn; KHÔNG dùng `git stash` trong checkout chung. (b) Dấu nháy `'` trong chuỗi `services.ts` làm hỏng cú pháp (dev 500) mà `astro check` không báo → sửa trước khi commit; luôn chạy `npx astro build` trước khi push.
- **Việc còn lại / lưu ý cho AI sau:** chủ dự án nên vào GSC → URL Inspection → "Yêu cầu lập chỉ mục" cho 8 URL dịch vụ. Thư mục `Fintech24h-csp/` (của phiên khác, untracked) chứa `dist/` khiến `astro check` báo ~34 lỗi giả; lọc lỗi theo `src/`. CSP `img-src` vẫn cho `i.pravatar.cc` (không còn dùng). Theo dõi GSC 4–8 tuần: hiển thị/vị trí của các trang dịch vụ cho cụm từ khoá trong báo cáo audit.


### 2026-10-23 (DealMakers: tách biệt lợi ích Capital vs Solution Partner)
- **Đã làm:** giữ nguyên toàn bộ lợi ích cũ, **thêm** lợi ích mới cho 2 nhóm trong `partnerTracks` (`ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`): Capital thêm 2 dòng landing + 8 dòng trang partner-benefits (vị trí nhà tài trợ chính, xem deal sớm, tìm deal theo thesis, chủ trì pitch, báo cáo thị trường đồng thương hiệu, truyền thông theo giai đoạn cho portfolio, ghim bài cộng đồng, ưu đãi dịch vụ Fintech24h cho portfolio); Solution thêm 2 dòng landing + 7 dòng (độc quyền ngành, đối tác khuyên dùng, ưu tiên giới thiệu, ưu đãi riêng thành viên, báo cáo giới thiệu định kỳ, truyền thông theo giai đoạn cho khách hàng, ghim bài cộng đồng). Mô tả 2 thẻ thêm một vế định vị. Bảng so sánh thêm 8 dòng (dùng ✓ chứ không ★ vì chú thích ★ = "where relevant"). Lời lẽ chung chung theo yêu cầu, không số liệu/ví dụ.
- **Vì sao:** chủ dự án thấy 2 gói giống nhau dù giá khác; muốn tạo khác biệt lớn, gồm cả hỗ trợ truyền thông xuyên suốt các giai đoạn phát triển dự án (không chỉ trong DealMakers).
- **Trạng thái:** đã kiểm tra local landing + partner-benefits ở en/ar/zh, desktop 1440px và mobile 375px. Chủ dự án đã duyệt; commit `7fa029a` (chỉ 3 file ss3*.ts), push main, **đã verify live** landing + partner-benefits en/ar/zh (bảng 21 dòng).
- **Việc còn lại / lưu ý cho AI sau:** các lợi ích mới là cam kết vận hành (Deal Digest, pitch session, ghim bài, báo cáo...) nên đội Fintech24h cần quy trình thực hiện.

### 2026-10-23 (DealMakers: thêm phần lợi ích KOL Partner)
- **Đã làm:** thêm `kolPartnerTrack` (type `KolPartnerTrack`) vào `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`: mô tả, 11 lợi ích, mục "What KOL Partners share" (2 cam kết của KOL: đăng bài về DealMakers/Season 3 và đăng thông báo trở thành đối tác trên mạng xã hội), `interest` khớp lựa chọn "KOL Partner" của form. Trang `partner-benefits` (en/ar/zh) có thẻ thứ 6 `#kol` sau Media Partner, kèm khối cam kết và nút đăng ký điền sẵn form. `kolPartnerBenefits` (tag trên landing) tăng từ 2 lên 4 dòng; section KOL trên landing thêm dòng "In return..." và link "See the full KOL Partner benefit list" tới `#kol`.
- **Vì sao:** chủ dự án muốn KOL thấy rõ mọi lợi ích nhận được, và rõ KOL chỉ cần đăng bài về DealMakers + thông báo hợp tác.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440px + mobile 375px, nút đăng ký điền sẵn "KOL Partner". Đã live trong commit `1da0e0d`. Bảng so sánh chưa có cột KOL.
- **Đã làm (bổ sung cùng ngày, Media Partner):** `PartnerTrack` thêm 2 trường tùy chọn `commitmentsLabel`/`commitments`. Media Partner (en/ar/zh) giữ 2 lợi ích cũ, thêm 5 lợi ích Fintech24h làm cho đối tác (đăng thông báo trên mọi mạng xã hội của Fintech24h, bài PR thông báo hợp tác, link về website + mạng xã hội đối tác, logo trong mục Media Partners của landing DealMakers, backlink từ logo) và mục "What Media Partners share" với 3 việc đối tác làm (thông báo hợp tác trên mọi kênh, đăng bài PR trên website, hỗ trợ truyền thông suốt Season 3). Landing: tag Media từ 2 lên 4 + dòng "In return...". Bảng so sánh: cột Media đổi "Partner Announcement" và "Dedicated PR" sang ✓.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop + mobile. Chủ dự án đã duyệt; commit `1da0e0d` (gộp KOL + Media, 8 file DealMakers), push main, **đã verify live** en/ar/zh (thẻ KOL 11+2, thẻ Media 7+3, link #kol trên landing).

### 2026-10-23 (Video giới thiệu DealMakers Club SS3)
- **Đã làm:** dựng video giới thiệu 66 giây bằng HyperFrames trong thư mục `dealmakers-video/` (đã thêm vào `.gitignore`, không thuộc site). Một bộ 9 cảnh dùng chung cho 3 khung: dọc 1080×1920, ngang 1920×1080, vuông 1080×1080 (`python3 build-roots.py <aspect>` + `./render-all.sh`, kết quả ở `dealmakers-video/renders/`). Nhạc: "Uplifting Bass" của Lily J (Mixkit, giấy phép miễn phí dùng thương mại, không cần ghi nguồn), drop khớp lúc logo xuất hiện. Chỉ dùng tư liệu thật: thẻ mời thành viên, ảnh Telegram chủ dự án gửi, ảnh chụp site live, logo đối tác.
- **Vì sao:** chủ dự án cần video giới thiệu chương trình cho mọi nền tảng.
- **Trạng thái:** `hyperframes check` sạch; đã xem ảnh chụp cả 3 khung. Âm thanh chỉ đo, chưa nghe thử. Ghi chú chi tiết ở `dealmakers-video/REVIEW.md`.
- **Việc còn lại / lưu ý cho AI sau:** sửa CSS theo khung hình ở `dealmakers-video/assets/aspect.css` (CSS trong cảnh bị giới hạn phạm vi nên không đặt quy tắc `.ar-*` trong cảnh). Cần xác nhận những người xuất hiện trong ảnh Telegram đồng ý lên video.

### 2026-10-24 (Video DealMakers v2 — "The Room")
- **Đã làm:** làm lại video theo phản hồi (sai font/màu so với trang SS3, rối, nhạc chán, hiệu ứng nhạt). Nghiên cứu trước: đọc `src/styles/dealmakers.css` (font, màu, nút gradient vàng→xanh ngọc mono in hoa, grain, sao trôi, kính lỏng, viền spotlight), tổng hợp xu hướng motion 2026, rà kho hiệu ứng HyperFrames, đo 18 bài nhạc Mixkit. Chủ dự án chọn hướng A "The Room" + nhạc "Let's Move" (120 BPM). Dựng lại toàn bộ trong `dealmakers-video/`: nguồn cảnh ở `scenes/`, `python3 build.py <aspect>` sinh `compositions/` + `index.html` (chuyển cảnh shader WebGL ở mọi điểm nối qua `@hyperframes/shader-transitions`, cần class `scene` trên host). Bản v1 lưu ở `dealmakers-video/old-v1/`.
- **Trạng thái:** check sạch, đã xem bản xuất thử dọc và ảnh chụp ngang/vuông. Đã xuất 3 bản chính thức (63,8 s, −14,9 LUFS, không rè), đã soát khung hình từ file MP4.
- **Lưu ý cho AI sau:** snapshot KHÔNG vẽ chuyển cảnh shader, phải xuất thử để xem; render chậm hơn vì page-side compositing. Phần tử dùng clip-path phải có kích thước (lỗi cũ: div cao 0 làm mất cả dòng tin nhắn).

### 2026-10-24 (Video DealMakers v3 — sửa font/màu, nhạc mới, bỏ số 149)
- **Nguyên nhân đã tìm (đo trực tiếp):** nền video ám nâu/ô-liu (`#342b1f`) vì quầng sáng vàng + 2 orb quá đậm, trong khi trang SS3 gần đen trung tính (`#111010`); chữ khó đọc vì letter-spacing −0,025…−0,035em (trang −0,01em), tách từng ký tự làm mất kerning, cỡ quá lớn.
- **Đã làm:** giảm quầng sáng/orb, grain 7%; letter-spacing −0,01em, cỡ chữ nhỏ lại, hiệu ứng theo từ thay vì ký tự. Nhạc mới "The Last Point" (raspberrymusic, Pixabay; **trang Pixabay ghi "Content ID Registered"** nên YouTube/Facebook có thể báo claim, có thể cần whitelist), ~135 BPM; ghép đoạn 9,07–44,6 s + 74,8–103,2 s để bỏ đoạn chùng. Cảnh được viết theo lưới 120 BPM và phát theo tempo thật bằng `timeScale` (K = 0,88824) trong `build.py`. Bỏ số 149: cảnh bức tường ghi "Founders. CEOs. Fund partners."; thêm cảnh `names` "Members from teams at" (Binance, Animoca Brands, Wintermute, HashKey Capital, Gate Ventures, Bitget, Fireblocks, Amber Group…) lấy từ danh bạ thành viên công khai, có dòng ghi nguồn. Video 64 s, đã xuất 3 bản (−15,2 LUFS, không rè) và soát khung hình từ file MP4. Bản v2 lưu ở `old-v2/`.

### 2026-10-24 (Video DealMakers bản B "Into the Club" cho kênh Fintech24h)
- **Đã làm:** dựng thêm một phiên bản khác hẳn v3, trong thư mục riêng `dealmakers-video-b/` (đã thêm vào `.gitignore`). Giữ nhận diện DealMakers (chủ dự án chọn), cốt truyện B "Into the Club": một cú máy liền mạch, mỗi cảnh kết thúc bằng cú lao vào một vật và cảnh sau mở ra bên trong vật đó (điện thoại khoá màn hình nhận thông báo duyệt → nhóm Telegram thật → thẻ mời → chia bài các thẻ mời thành viên → lao qua mã QR → website nằm ngửa thành đường băng, chữ bay xuyên qua → đường hầm thẻ thành viên 3D + tên công ty thành viên → dolly ngang 3 bước "How it works" → vòng xoay 3D logo đối tác Capital/Solution/Media/KOL → con trỏ bấm "Apply to join" trên site, nút phóng to rồi thu lại thành nút của end card). Không dùng shader như v3. Nhạc "Digital Technology" (AtlasAudio, Pixabay, **không ghi Content ID**), 100 BPM; ghép beat 24–112 + beat 240–hết (`assets/music/bed-b.mp3`), drop ở 4,8 s, các crash 24,0/43,2/62,4 s trùng điểm cắt. `python3 build.py <aspect>` + `./render-all.sh` → `renders/DealMakers-Into-the-Club-{portrait,landscape,square}.mp4`. Bố cục theo khung ở `assets/aspect-b.css`; toạ độ cú lao (bảng `G` trong từng cảnh) phải khớp CSS.
- **Vì sao:** chủ dự án muốn thêm một phiên bản khác nhạc, khác hiệu ứng để đăng lên kênh Fintech24h.
- **Trạng thái:** `hyperframes check` 0 lỗi; đã xem ảnh chụp cả 3 khung. Đã xuất 3 bản (64,1 s, −14,5 LUFS, đỉnh −1,4 dBFS, không rè) và soát các điểm nối từ file MP4. Âm thanh chỉ đo, chưa nghe thử. Chưa đăng lên kênh nào.
- **Lưu ý:** ảnh nhóm Telegram có thẻ mời của thành viên Abdulla Ar-Rafi (Victus Global); nên chắc chắn các thành viên xuất hiện đồng ý lên video.
- **Bổ sung cùng ngày (bản B):** theo yêu cầu chủ dự án, cảnh thẻ mời (`scenes/deal.html`) giờ chia thẻ **Vincent Nguyen (Founder & CEO) trước, rồi Phat Vo (Co-Founder & CPO)**, mỗi người 2 nhịp kèm bảng tên; sau đó 4 thẻ thành viên. Cuối cảnh thẻ Vincent bật ra khỏi chồng, nằm lên trên cùng và camera lao qua QR của thẻ Vincent. Ảnh: `assets/img/card-vincent-nguyen.jpg`. Đã xuất lại 3 bản.

### 2026-10-26 (DealMakers: thêm Media Partner DGroup Capital)
- **Đã làm:** thêm `DGroup Capital` (logo `https://fintech24h.com/wp-content/uploads/2026/10/image_2026-10-26_08-41-23.png`, link `https://dgroup.capital/`) vào danh sách Media Partner trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, đứng sau The Cryptonomist. Logo nằm trên `fintech24h.com` nên CSP `img-src` đã cho phép.
- **Vì sao:** chủ dự án yêu cầu thêm đối tác truyền thông mới cho Season 3.
- **Trạng thái:** đã kiểm tra local en/ar/zh (logo tải được, link đúng), desktop + mobile 375px. Chủ dự án đã duyệt; commit `d40460c` (chỉ 3 file ss3*.ts), push main, **đã verify live** en/ar/zh (logo tải được, link dgroup.capital đúng).

### 2026-10-27 (DealMakers: thêm KOL Partner Danjo Capital Master)
- **Đã làm:** thêm KOL `Danjo Capital Master` (@DanjoCapitalMaster) vào `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Thien Thien. 4 nền tảng: YouTube `youtube.com/c/DanjoCapitalMaster`, Telegram `t.me/danjocapitalmaster`, X `twitter.com/Capitaldanjo`, TikTok `tiktok.com/@danjocapital`. Tag: thị trường "Global", chủ đề "NFT & GameFi", "Crypto projects" (suy từ mô tả kênh "Crypto Celebrity | NFT KING" và các video gần đây; chủ dự án có thể sửa). Ảnh đại diện cắt vuông 400px từ ảnh chủ dự án gửi → `public/dealmakers/kol/danjocapitalmaster.jpg`. `KolPartners.astro`: thêm icon YouTube + TikTok (trước chỉ hiện chữ YT/TT); card có từ 2 nền tảng trở lên thì xếp icon thành hàng dưới tag thay vì ở góc (card 1 nền tảng như Thien Thien giữ nguyên); tên KOL xuống tối đa 2 dòng thay vì bị cắt.
- **Vì sao:** chủ dự án yêu cầu thêm KOL mới.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440px + mobile 375px, 4 link đúng, không tràn ngang. Chủ dự án đã duyệt; commit `668e247` (5 file: `KolPartners.astro`, 3 file ss3*.ts, ảnh), push main, **đã verify live** en/ar/zh (ảnh tải được, 4 icon, 4 link đúng).
- **Bổ sung (thống nhất card KOL):** chủ dự án thấy 2 card KOL khác nhau (Thien Thien để icon X ở góc, Danjo xếp icon thành hàng; nội dung căn giữa dọc nên lệch nhau khi số dòng tag khác). Sửa `KolPartners.astro`: mọi card KOL đều xếp icon thành hàng dưới tag (bỏ kiểu icon ở góc), và card KOL căn nội dung lên đầu (`items-start`) nên ảnh + tên thẳng hàng giữa các card. Ô "Your spot" giữ căn giữa. Viền vàng trong ảnh chụp của chủ dự án là hiệu ứng hover, cả 2 card như nhau. Đã kiểm tra local en/ar, desktop 1440 + mobile 375. Chủ dự án đã duyệt; commit `a1241c0` (chỉ `KolPartners.astro`), push main, **đã verify live** en/ar/zh (2 card cùng kiểu, ảnh + tên thẳng hàng, không còn icon ở góc).

### 2026-10-27
- **Đã làm:** trang `/author/phat-vo`: email thành khối liên hệ nổi bật ở đầu cột (icon, nhãn "Email", địa chỉ chữ thường 14px màu chữ chính, viền/nền nhấn, nút "Copy email"); nhãn Telegram/LinkedIn bỏ opacity 70%, lên 11px. **Vì sao:** chủ dự án thấy email không nổi bật, khó đọc. **Trạng thái:** commit `87700f5`, test preview (desktop/mobile, sáng/tối) rồi `versions deploy` + push, **đã verify live**. **Lưu ý:** email lấy từ `team.ts` (`email`), copy dùng `<script>` thường (CSP-safe).

### 2026-10-27 (DealMakers: tiêu đề section đối tác rõ hơn + section DealMakers Pulse)
- **Đã làm (tiêu đề):** 3 section `PartnerTracks`, `MediaPartners`, `KolPartners` trước đây chỉ ghi tên section ở dòng eyebrow mono 10–11px, còn H2 là khẩu hiệu nên khó biết là section gì. Giờ: eyebrow thành nhãn viên thuốc có chấm xanh ("Season 3 · …"), **H2 là tên section** cỡ `text-h2` có gradient ("Category Partners", "Media Partners", "KOL Partners"; ar: "شركاء الفئة", "الشركاء الإعلاميون", "شركاء KOL"; zh: "类别合作伙伴", "媒体合作伙伴", "KOL 合作伙伴"), khẩu hiệu cũ chuyển thành dòng phụ font Fraunces. Không đổi nội dung khác.
- **Đã làm (Pulse):** component mới `src/components/sections/dealmakers/PulseNews.astro`, đặt sau FAQ ở cuối trang SS3 en/ar/zh: 3 bài mới nhất của chuyên mục WordPress `dealmakers-pulse` (id 56) — ảnh bìa (tỉ lệ 768×552 như ảnh WP), ngày, tiêu đề, trích đoạn, link `/blog/<slug>`; nút "View all" → `/blog/category/dealmakers-pulse`. Lấy bài lúc build (trang SS3 là prerender) qua `getPostsByCategory`; **bài Pulse mới chỉ hiện sau lần deploy kế tiếp**. WP lỗi/trống thì section tự ẩn. Tiêu đề bài giữ tiếng Anh ở mọi ngôn ngữ.
- **Lưu ý:** chạy `npm run build` ở máy local cũng gửi IndexNow (bị 403, không ảnh hưởng) — lần sau kiểm tra build nên dùng `astro check` hoặc dev server.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440 + mobile 375, không tràn ngang; `astro check` sạch; build ra HTML có section Pulse. Chủ dự án đã duyệt; commit `a5869ac` (7 file), push main, **đã verify live** en/ar/zh (H2 mới đúng, Pulse hiện 3 bài, ảnh tải được).
- **Bổ sung (gọn lại):** `PulseNews.astro` bỏ đoạn trích, mỗi thẻ chỉ còn ảnh, ngày, tiêu đề, "Read the article". `MediaPartners`/`KolPartners` (en/ar/zh): rút dòng mô tả còn 1 câu ngắn (Media: "Respected Web3 and fintech media bringing Season 3 to a wider audience." KOL: "Independent Web3 and fintech KOLs, sharing Season 3 with their communities.") và dòng "In return" ngắn lại; 2 dòng này rộng hơn (`max-w-2xl`) + `text-wrap: balance` để không rớt chữ lẻ. Đã kiểm tra local desktop 1440 + mobile 375. Chủ dự án đã duyệt; commit `84f3d30` (3 file), push main; **verify live: mô tả mới đã lên en/ar/zh, nhưng section Pulse biến mất** vì lần build trên Cloudflare không lấy được bài từ WordPress (WP vẫn trả bài bình thường khi kiểm tra sau đó) nên section tự ẩn.
- **Sửa (chờ duyệt):** `PulseNews.astro` dùng chung 1 lần gọi WP cho cả 3 trang en/ar/zh, thử lại tối đa 3 lần; nếu vẫn lỗi thì dùng `src/data/dealmakers/pulse-fallback.ts` (3 bài Pulse mới nhất lưu sẵn: TheHolyCoins, The Cryptonomist, Vooc Zone) thay vì ẩn section. Đã thử `astro build` với WP giả lỗi: cả 3 trang vẫn có section Pulse 3 bài. Muốn bản dự phòng khớp bài mới thì cập nhật file này. Chủ dự án đã duyệt; commit `6c4edaa` (2 file), push main, **đã verify live** en/ar/zh: section Pulse trở lại, 3 thẻ chỉ có tiêu đề (không đoạn trích), ảnh tải được.

### 2026-10-28 (DealMakers Pulse: lưới 3×3 + tự cập nhật bài mới)
- **Nguyên nhân bài mới không hiện:** trang SS3 dựng tĩnh lúc deploy; bài "NewsPatrolling…" đăng 28/10 sau lần deploy cuối (27/10) nên không có trong trang.
- **Đã làm:** `src/lib/dealmakersPulse.ts` (hàm `getPulseCards`, dùng chung); endpoint mới `src/pages/dealmakers/pulse.json.ts` (`prerender = false`, chạy trên Worker, đọc WP qua cache `fetchWP`, trả JSON cache 5 phút; WP lỗi → 503 no-store). `PulseNews.astro`: tối đa 9 thẻ, lưới 3 cột desktop / 2 cột mobile, khung `max-w-4xl` (~280px/thẻ), thẻ gọn (ảnh, ngày, tiêu đề); script (bundle thành file ngoài, không thêm hash CSP) gọi `/dealmakers/pulse.json` khi tải trang và vẽ lại thẻ nếu danh sách khác bản dựng sẵn → bài mới hiện trong ~5 phút mà không cần deploy. `pulse-fallback.ts` cập nhật 8 bài hiện có (snapshot 28/10). Ngày tiếng Ả Rập `dir="auto"`.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440 + mobile 375; thử giả lập trang thiếu bài → script tự bổ sung đủ 8 bài, NewsPatrolling lên đầu; `astro check` sạch; `astro build` ổn (dòng `_headers` dài nhất 1656/2000). Chủ dự án đã duyệt; commit `63fa6ac` (4 file), push main, **đã verify live**: en/ar/zh có 8 thẻ, NewsPatrolling đứng đầu, ảnh tải đủ; `https://fintech24h.com/dealmakers/pulse.json` trả 200, `cache-control: public, max-age=300`, trang gọi endpoint thành công.

### 2026-10-28 (DealMakers: thêm Media Partner NewsPatrolling)
- **Đã làm:** thêm `NewsPatrolling` (logo `https://fintech24h.com/wp-content/uploads/2026/10/newspatrolling.jpg`, link `https://newspatrolling.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau DGroup Capital. Logo là JPG vuông nền trắng nên hiện thành ô vuông trắng nhỏ trong lưới (giống kiểu Vooc Zone); có bản logo ngang/nền trong suốt thì sẽ to và hợp nền tối hơn.
- **Trạng thái:** đã kiểm tra local en/ar/zh. Chủ dự án đã duyệt; commit `8cd2cd9` (chỉ 3 file ss3*.ts), push main, **đã verify live** en/ar/zh (logo tải được, link newspatrolling.com đúng; Pulse vẫn 8 thẻ).

### 2026-10-30 (DealMakers: thêm Media Partner TheHolyCoins)
- **Đã làm:** thêm `TheHolyCoins` (logo `https://fintech24h.com/wp-content/uploads/2026/10/theholycoins-white-font-transparent-bg.png`, chữ trắng nền trong suốt; link `https://theholycoins.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau NewsPatrolling.
- **Vì sao:** chủ dự án yêu cầu; bài Pulse về TheHolyCoins đã đăng 27/10 nhưng logo chưa có trong lưới.
- **Trạng thái:** đã kiểm tra local en/ar/zh (logo tải được, link đúng, hiển thị đẹp trên nền tối). Chủ dự án đã duyệt; commit `63c6cde` (chỉ 3 file ss3*.ts), push main, **đã verify live** en/ar/zh (logo tải được, link theholycoins.com đúng).

### 2026-10-30 (DealMakers: thêm Media Partner CryptosNewss)
- **Đã làm:** thêm `CryptosNewss` (logo `https://fintech24h.com/wp-content/uploads/2026/10/CryptosNewss-Logo-White-BG.png`, link `https://cryptosnewss.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau TheHolyCoins. Logo gốc chữ cam trên nền trắng; theo yêu cầu chủ dự án đã tách nền: chỉ xoá vùng trắng nối với mép ảnh (giữ phần trắng bên trong biểu tượng "$"), viền khử quầng trắng, cắt sát → `public/dealmakers/partners/cryptosnewss.png` (689×106, nền trong suốt); `logoUrl` trỏ `/dealmakers/partners/cryptosnewss.png` thay vì file WP.
- **Trạng thái:** đã kiểm tra local en/ar/zh. Chủ dự án đã duyệt; commit `c9fa059` (3 file ss3*.ts + `cryptosnewss.png`), push main, **đã verify live** en/ar/zh (`/dealmakers/partners/cryptosnewss.png` trả 200, link cryptosnewss.com đúng).

### 2026-10-30 (DealMakers: thêm KOL Partner Rosie Do)
- **Đã làm:** thêm KOL `Rosie Do` (@RosieAIGrowth, X `https://x.com/RosieAIGrowth`; Telegram chủ dự án gọi là @D_Rosie, chưa đưa lên card vì chưa có link) vào `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Danjo. Tag suy từ hồ sơ X ("AI Blockchain | Business Development Strategy & Growth", hoạt động tại TP.HCM): thị trường "Vietnam", chủ đề "AI & Blockchain", "BD & Growth" (ar/zh dịch tương ứng). Ảnh 400×400 → `public/dealmakers/kol/rosieaigrowth.jpg`. Với 3 KOL, hàng đã đầy nên ô "Your spot" tự ẩn (nút "Become a KOL Partner" vẫn có bên dưới).
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440 + mobile 375. Chủ dự án đã duyệt; commit `e5a316d` (3 file ss3*.ts + ảnh), push main, **đã verify live** en/ar/zh (ảnh tải được, link X đúng).

### 2026-10-30 (DealMakers: thêm KOL Partner Tsunami House)
- **Đã làm:** thêm KOL `Tsunami House` (@TsunamiHouse, X `https://x.com/TsunamiHouse`) vào `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Rosie Do. Tag suy từ hồ sơ X ("Global Crypto Community | Social Promotion • Community Marketing • KOL Exposure", vị trí Global): "Global", "Crypto community", "Social promotion" (ar/zh dịch tương ứng). Bio có Telegram liên hệ t.me/Tsunami8686 nhưng chưa đưa lên card (chủ dự án chỉ gửi X). Ảnh 424px thu về 400×400 → `public/dealmakers/kol/tsunamihouse.jpg`. Theo yêu cầu chủ dự án, **bỏ ô "Your spot"** khi đã có KOL (`KolPartners.astro`: `openSpots` = 0 nếu có ít nhất 1 KOL; chỉ hiện 3 ô khi chưa có KOL nào); lưới đổi sang flex-wrap căn giữa (1/2/3 cột) nên hàng cuối lẻ nằm giữa. Nút "Become a KOL Partner" bên dưới giữ vai trò lời mời.
- **Trạng thái:** đã kiểm tra local en/ar/zh, desktop 1440, tablet 768, mobile 375, không tràn ngang. Chủ dự án đã duyệt; commit `c688194` (3 file ss3*.ts + ảnh + `KolPartners.astro`), push main, **đã verify live** en/ar/zh (4 card, 0 ô trống, Tsunami House giữa hàng 2, ảnh tải được).

### 2026-10-30 (Rà soát bảo mật toàn diện + sửa 3 lỗi không ảnh hưởng giao diện)
- **Đã rà:** toàn bộ code (middleware/CSP, wordpress.ts, các route SSR, workers wp-proxy/dealmakers-community/apps-script, plugin WP), `npm audit`, secret trong repo + lịch sử git (không có), thăm dò live.
- **Đã sửa (commit `43e95e7`, deploy version `387e4610`):**
  1. `verify-members.astro`: 2 khối JSON trong `<script>` nay escape `<` (`<`). Trước đó tên team-member từ WP (decode entity) có thể chứa `</script>` → chèn script được cấp nonce CSP.
  2. `stripCmsScripts()` (`src/lib/utils.ts`) gỡ mọi `<script>` khỏi HTML WordPress trước khi render (BlogLayout, tiêu đề bài ở trang tác giả, case study); giữ `platform.twitter.com/widgets.js`. Lý do: một `</div>` thừa trong bài đóng sớm `[data-cms-content]` nên script phía sau được HTMLRewriter gắn nonce. Lớp đếm `cmsDepth` trong securityHeaders.ts vẫn giữ làm lớp phụ.
  3. `workers/apps-script/Code.gs`: mọi ô người dùng nhập ở sheet Leads / DealMakers Apply / Telegram Join đi qua `safeCell_()` (chống chèn công thức `=IMAGE(...)`, `=HYPERLINK(...)`).
- **Trạng thái:** 1+2 đã so HTML live vs preview 47 trang (chỉ khác nonce/sao random), rà 387 bài WP (chỉ có ld+json đã bị gỡ sẵn + 1 tweet), **đã deploy & verify live** (blog/author/verify-members 200, CSP nonce đúng, không lỗi console). **Mục 3 CHƯA chạy thật:** chủ dự án phải dán Code.gs vào Apps Script → Deploy → Manage deployments → Edit → New version (giữ URL /exec).
- **Việc còn lại (không sửa vì đụng vận hành/giao diện):**
  - `origin.fintech24h.com` không qua Cloudflare (header `server: LiteSpeed`): `wp-login.php` 200 và `xmlrpc.php` bật `system.multicall` → dò mật khẩu né WAF. Cần tắt XML-RPC + chỉ cho wp-login từ IP Cloudflare/header bí mật của wp-proxy (làm trên hosting).
  - `/v1/pulse` công khai Telegram ID + username 8 thành viên (frontend đang dùng để hiện @username và avatar).
  - `npm audit`: 24 cảnh báo (1 critical, 17 high), gốc là Astro 4.16 + @astrojs/cloudflare 11; lỗi chạm runtime đã thử live: `/_image` bị chặn 403, không phản chiếu X-Forwarded-Host, không dùng server islands. Cần kế hoạch nâng cấp Astro riêng.

### 2026-10-31 (DealMakers: thêm Media Partner BlockmanPR)
- **Đã làm:** thêm `BlockmanPR` (link `https://blockman.pro/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau CryptosNewss. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/10/horizontal-dark-transparent-scaled.png` (2560×557, nền trong suốt, viền trống dày) được cắt sát + thu về 1200×191 → `public/dealmakers/partners/blockmanpr.png` (41 KB) để to hơn trong ô và tải nhẹ hơn.
- **Trạng thái:** đã kiểm tra local en/ar/zh. Chủ dự án đã duyệt; commit `6cd4d80` (3 file ss3*.ts + `blockmanpr.png`), push main, **đã verify live** en/ar/zh (logo trả 200, link blockman.pro đúng).

### 2026-10-31 (DealMakers: thay logo Media Partner CryptosNewss)
- **Đã làm:** thay logo CryptosNewss bằng bản mới `https://fintech24h.com/wp-content/uploads/2026/10/CryptosNewss.com-New-cover-logo.png` (755×190, chữ trắng trên nền cam). Theo yêu cầu chủ dự án **giữ nguyên nền cam** (không tách nền), dùng file gốc → `public/dealmakers/partners/cryptosnewss-2026.png` (17 KB). Đổi tên file (thay vì ghi đè) để trình duyệt/CDN không giữ ảnh cũ trong cache; xoá `cryptosnewss.png` cũ. Cập nhật `logoUrl` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `82608c1` (3 file ss3*.ts + thêm `cryptosnewss-2026.png`, xoá `cryptosnewss.png`), push main, **đã verify live** en/ar/zh (trang dùng file mới, ảnh trả 200). Ghi chú: `wrangler deployments list` báo lỗi xác thực (code 10000) với token hiện tại, nên verify bằng curl trang live.

### 2026-11-03 (DealMakers: thêm Media Partner Coinstelegram + CoinGabbar)
- **Đã làm:** thêm `Coinstelegram` (`https://coinstelegram.com/`) và `CoinGabbar` (`https://www.coingabbar.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau BlockmanPR. Logo gốc từ WP (`/wp-content/uploads/2026/11/Coinstelegram.png`, `/2026/11/coinbabbar.png`, đều 480×240 trắng trên nền trong suốt) được cắt sát viền trống → `public/dealmakers/partners/coinstelegram.png` (358×206) và `coingabbar.png` (438×155) để logo to hơn trong ô.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `ce077ed` (3 file ss3*.ts + 2 ảnh logo), push main, **đã verify live** en/ar/zh (cả 2 logo có trên trang, ảnh trả 200).

### 2026-11-04 (DealMakers: thêm Media Partner ICT2GO)
- **Đã làm:** thêm `ICT2GO` (`https://ict2go.ru/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau CoinGabbar. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/ict2go-3-1.png` (372×92, nền trong suốt, đã sát viền, đọc rõ trên nền tối) dùng nguyên bản → `public/dealmakers/partners/ict2go.png`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `f89babc` (3 file ss3*.ts + `ict2go.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-06 (DealMakers: thêm Media Partner Cryptoken Media)
- **Đã làm:** thêm `Cryptoken Media` (link `https://cryptobrowser.io/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau ICT2GO. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/White.png` (1345×488, trắng trên nền trong suốt, chữ "CRYPTOKEN MEDIA") thu về 600×218 → `public/dealmakers/partners/cryptoken-media.png`. Tên logo khác domain nên đã kiểm tra: trang chủ cryptobrowser.io có bài "Cryptoken Media Named Official Media Partner…", tức cùng đơn vị.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `8ebe1b2` (3 file ss3*.ts + `cryptoken-media.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-06 (DealMakers: đổi link Cryptoken Media)
- **Đã làm:** theo yêu cầu chủ dự án, đổi `websiteUrl` của Cryptoken Media từ `https://cryptobrowser.io/` sang `https://cryptoken.media/` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts` (logo giữ nguyên).
- **Trạng thái:** đã build thử local. Chủ dự án đã duyệt; commit `476eda1` (3 file ss3*.ts), push main, **đã verify live** en/ar/zh (link cryptoken.media, không còn cryptobrowser.io).

### 2026-11-09 (DealMakers: thêm Media Partner Glov)
- **Đã làm:** thêm `Glov` (Глов, link `https://theglove.ru/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Cryptoken Media. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/glov-scaled.png` (2560×950, chữ đen trên khung trắng đặc) được đổi thành chữ trắng nền trong suốt (để không thành khối trắng trên nền tối), cắt sát, thu về 600×289 → `public/dealmakers/partners/glov.png`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `19418f1` (3 file ss3*.ts + `glov.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-10 (DealMakers: thêm Media Partner Edarabia, entARABI, Expand)
- **Đã làm:** thêm 3 media partner vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Glov:
  - `Edarabia` (`https://www.edarabia.com/`): logo ô vuông nền gradient đỏ-xanh (`/wp-content/uploads/2026/11/edarabia.jpg`, 2048²) giữ nguyên kiểu, thu về 400×400 → `public/dealmakers/partners/edarabia.jpg`.
  - `entARABI` (`https://entarabi.com/`): logo ô vuông đen + xanh (`entARABI-LOGO.png`, 600²) giữ nguyên, thu về 400×400 → `entarabi.png`.
  - `Expand` (`https://toexpand.com/`): logo gốc `expand.webp` chữ đen nền trong suốt (không thấy trên nền tối) → đổi chữ thành trắng, giữ mũi tên xanh lá, bỏ bóng mờ quanh chữ → `expand.png` (320×84).
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `019d2dc` (3 file ss3*.ts + 3 ảnh logo), push main, **đã verify live** en/ar/zh (cả 3 logo có trên trang, ảnh trả 200).

### 2026-11-10 (DealMakers: nhãn "còn 2/3 slot" đỏ ở gói Solution Partner)
- **Đã làm:** thẻ Solution Partner trong bảng giá (`PricingPackages.astro`, trang ss3 en/ar/zh) có thêm nhãn viên thuốc màu đỏ ngay dưới giá: chấm đỏ + chữ + thanh 3 vạch (1 vạch xám = đã có đối tác, 2 vạch đỏ = còn trống). Dữ liệu ở trường mới `availability: { left, total, label }` của `PricingPackage` (`ss3.ts`), đã điền cho `solution-partner` ở cả 3 ngôn ngữ: en "2/3 slots left", ar "متبقٍّ 2/3", zh "仅剩 2/3 个名额". Bản en dùng chữ mono in hoa giãn chữ; ar/zh dùng chữ thường không giãn (giãn chữ làm đứt nét chữ Ả Rập). **Khi bán thêm slot: chỉ sửa `left` và `label` trong 3 file ss3*.ts.**
- **Trạng thái:** đã xem trên dev server en (desktop), ar (desktop, RTL), zh (mobile 375px) và build thử. Chủ dự án đã duyệt; commit `cd2c9d7` (PricingPackages.astro + 3 file ss3*.ts), push main, **đã verify live** en/ar/zh (nhãn có trên cả 3 trang).

### 2026-11-17 (DealMakers: thêm Media Partner CoinPedia)
- **Đã làm:** thêm `CoinPedia` (`https://coinpedia.org/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Expand. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/coinpedia.jpg` (1080×1080, huy hiệu tròn đỏ trên nền vuông trắng) được cắt theo hình tròn (bỏ 4 góc trắng, viền khử răng cưa), thu về 256×256 → `public/dealmakers/partners/coinpedia.png`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `e493a4d` (3 file ss3*.ts + `coinpedia.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-19 (DealMakers: thêm KOL Partner Erik Hodler)
- **Đã làm:** thêm `Erik Hodler` (@ErikHodler) vào cuối `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Tsunami House. Kênh: X `https://x.com/ErikHodler` + Telegram `https://t.me/ErikHodler` (lấy từ bio X). Nhãn suy từ bio "Crypto News & #Bitcoin Hunter | 1000+ Global Crypto KOL Network", vị trí "World Wide", ~78,9 N follower: markets Global/عالمي/全球; topics Crypto news, KOL network (ar: أخبار الكريبتو، شبكة KOL; zh: 加密新闻、KOL 网络). Ảnh `https://fintech24h.com/wp-content/uploads/2026/11/photo_2026-11-19-22.29.55.jpeg` (640²) thu về 400×400 → `public/dealmakers/kol/erikhodler.jpg`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `ceb7028` (3 file ss3*.ts + `erikhodler.jpg`), push main, **đã verify live** en/ar/zh (thẻ có ảnh + link X/Telegram, ảnh trả 200).

### 2026-11-21 (DealMakers: thêm Media Partner CoinCarp)
- **Đã làm:** thêm `CoinCarp` (`https://www.coincarp.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau CoinPedia. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/Coincarp-1.png` (800×800, nền trong suốt, chữ đen không thấy trên nền tối, viền trống rất lớn) → đổi chữ thành trắng, giữ biểu tượng cá xanh, cắt sát → `public/dealmakers/partners/coincarp.png` (755×147).
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `e5b9851` (3 file ss3*.ts + `coincarp.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-26 (Blog redesign: Research Hub + trang chuyên mục + tìm kiếm; ẩn Uncategorized)
- **Đã làm:** theo 2 bản thiết kế chủ dự án duyệt (canvas "Fintech24h Blog Redesign" và "Fintech24h Blog Category Pages"):
  - `/blog` (`BlogIndexSection.astro`): hero có ô tìm kiếm (⌘K) + chips trending + bảng "Desk index" (số bài/chuyên mục, thanh tỷ lệ); thanh chuyên mục (`ui/BlogDeskTabs.astro`); bài nổi bật (bài mới nhất không thuộc Dealmakers Pulse) + danh sách Latest 01–05 (không gồm Pulse); "Research Library" lấy 8 bài Knowledge; dải "Dealmakers Pulse" (5 bài mới + ô "+N"); lưới các bài còn lại của trang 1 (không gồm Pulse); phân trang; khung đăng ký email + CTA (`BlogSubscribeCta.astro`). `/blog/page/N`: hero gọn + tabs + lưới + phân trang.
  - Trang chuyên mục (`CategoryListing.astro`, route `/blog/category/[slug]` có sẵn): breadcrumb, H1 SEO (giữ `categorySeo.title`, tô gradient tên chuyên mục), mô tả, số bài/ngày mới nhất/số trang, ô tìm kiếm trong chuyên mục, tabs, bài mới nhất dạng lớn (trang 1), lưới (mobile dạng hàng ảnh nhỏ), "Explore other desks". Chỉ hiển thị bài của chuyên mục đó.
  - Mới: `/blog/search?q=&category=&page=` (`pages/blog/search.astro`, noindex, dùng WP REST `search`); `searchPosts`, `getPostCategories`, `getFeaturedImageSized` (dùng ảnh 768/1024px WordPress thay bản gốc 1920px), `formatShortDate` trong `wordpress.ts`; `getDeskCopy` (nhãn ngắn + mô tả 1 dòng) trong `data/categorySeo.ts`.
  - **Ẩn Uncategorized:** `getAllCategories()` bỏ id 1 / slug `uncategorized` (tabs, desk index, sitemap-blog, route `/blog/category/uncategorized` → 404); danh mục sắp theo số bài giảm dần.
  - Đăng ký email gửi qua lead pipeline với `formType: 'Blog Newsletter'` → vào sheet Leads + Telegram + email.
- **Trạng thái:** `astro check` 0 lỗi; kiểm tra local + preview `a62118c6` ở 1440/834/390, cả dark và light mode: không lỗi console/CSP, không tràn ngang, ảnh tải đủ; status: /blog, /blog/page/2, 4 chuyên mục, /blog/category/knowledge/page/2, /blog/search 200; /blog/category/uncategorized 404. Chủ dự án duyệt; commit `46d29db`, deploy version `a62118c6`, push main, **đã verify live** (các route 200, uncategorized 404, không lỗi console, dark + light ở 1440/390).
- **Việc còn lại:**
  - WordPress xếp sai chuyên mục: bài "Glov Named Official Media Partner…" nằm trong Knowledge (nên là Dealmakers Pulse) nên đang hiện ở Latest/Knowledge; TheCryptoHype nằm cả News lẫn Partner. Sửa trong wp-admin.
  - "The Growth Brief": chưa có quy trình gửi bản tin; email đăng ký chỉ được lưu vào Leads, cần người gửi thật.
  - ~~Navbar ở khổ ~834px bị chật~~ → đã sửa cùng ngày (mục dưới).

### 2026-11-26 (Navbar: menu đầy đủ từ 1024px)
- **Đã làm:** `NavbarFast.astro`: link menu desktop `hidden md:flex` → `hidden lg:flex`, nút ☰ `md:hidden` → `lg:hidden`. Từ 1024px giữ nguyên giao diện cũ.
- **Vì sao:** ở 768–1023px các link căn giữa đè lên logo và nút theme/Get Proposal ("about us" rớt dòng, "contact" chạm nút theme).
- **Trạng thái:** kiểm tra local 390/834/1024/1440 dark + light, menu trượt mở được ở 834; preview `75367553` OK; commit `b0d0462`. Chủ dự án duyệt; deploy cùng đợt với mục dưới (version `ed6fe760`), **đã verify live**.

### 2026-11-26 (Trang thị trường US + Europe; sửa CTA light mode; làm lại Dealmakers Pulse trên /blog)
- **Đã làm:**
  - Trang mới `/blockchain-marketing-agency-usa/` (accent cyan, hero tách đôi + thẻ "Compliance-aware by default", lưới 2×2 "Why the US is different", bảng dịch vụ, FAQ có FTC Endorsement Guides + SEC §17(b)) và `/blockchain-marketing-agency-europe/` (accent tím, hero căn giữa + chips thị trường, 3 bước "MiCA-ready marketing", FAQ MiCA + chế độ FCA riêng của UK). Chỉ schema Service + FAQ (không LocalBusiness, không văn phòng ở US/EU). Nối vào footer Markets (cờ `us.svg`, `eu.svg` mới), FAQ cuối của 3 trang thị trường cũ, `services/index.astro`, ưu tiên sitemap trong `astro.config.mjs`.
  - CTA hero 3 trang Vietnam/Singapore/Dubai: light mode trước đây chữ trắng trên nền tint nhạt (gần như vô hình). Thêm style `:global(html[data-theme='light'])` → nút cam bóng chữ mực `#0b1a2e`, nút Telegram kính trắng chữ tối. Dark mode giữ nguyên.
  - `/blog` Dealmakers Pulse: bài mới nhất hiển thị lớn (ảnh tỷ lệ 7/5 không cắt banner, tiêu đề đầy đủ, trích đoạn), feed dòng thời gian 6 bài tiếp theo (ảnh nhỏ, ngày, tiêu đề đầy đủ tới 3 dòng), chấm "Live", số đối tác, nút "See all N announcements" + "Become a partner" (→ /dealmakers/ss3/). Lấy 7 bài Pulse.
- **Lưu ý nội dung cần chủ dự án xác nhận:** giá "từ ~$5,000/tháng, full-funnel $15,000+" trên 2 trang mới lấy theo trang Dubai; nội dung pháp lý (FTC, SEC 17(b), MiCA, FCA) viết dạng tổng quan, luôn kèm "xác nhận với luật sư".
- **Trạng thái:** `astro check` 0 lỗi; chụp local dark/light 1440/834/390; preview `ed6fe760` (gồm cả sửa navbar `b0d0462`): 5 trang thị trường + /blog 200, canonical đúng, 5 trang có trong sitemap, không lỗi console. Chủ dự án duyệt; deploy version `ed6fe760`, push main (`46d29db..a1359be`, gồm cả navbar `b0d0462`), **đã verify live**: 5 trang thị trường + /blog + / 200, footer có link Europe, navbar mới, CTA Dubai light mode đúng, Pulse mới không lỗi console.

### 2026-11-26 (SEO / GEO / AEO cho các trang thị trường)
- **Đã làm:**
  - `components/sections/MarketQuickAnswer.astro`: khối "At a glance" (đoạn trả lời trực tiếp + bảng Base/Services/Channels/Pricing/Rules + "Last updated") ngay dưới hero của cả 5 trang thị trường.
  - Schema `WebPage` (`dateModified: 2026-11-26`, about/publisher → `#organization`) trên 5 trang; `areaServed` của Organization (BaseLayout) và LocalBusiness trang chủ thêm `US`, `GB`, `EU`; FAQ schema trang chủ "What markets…" nhắc US + Europe.
  - Thẻ "United States" + "Europe" trong khối thị trường của KOL, PR, Community, Event, Business Development (lưới 5 cột desktop, 2 cột tablet); link thêm ở AI Marketing + Custom Solutions; tiêu đề section đổi "…in Asia, the Middle East, the US & Europe".
  - Ảnh OG riêng `public/og-usa.png`, `public/og-europe.png` (cùng kiểu og-dubai).
  - `public/llms.txt` (tóm tắt công ty, dịch vụ, 5 thị trường, chuyên mục blog, liên kết chính) cho AI crawler.
- **Trạng thái:** `astro check` 0 lỗi; preview `5ed496df`: llms.txt 200 text/plain, OG 200, schema WebPage có mặt, 7 trang dịch vụ đều link tới US + Europe, không lỗi console. Chủ dự án duyệt; deploy version `5ed496df`, push main (`a1359be..bdca571`), **đã verify live** (llms.txt, OG, khối At a glance, schema WebPage, link từ trang dịch vụ).
- **Việc còn lại:** gửi lại sitemap trong Google Search Console + "Request indexing" 2 URL mới; kiểm tra Cloudflare không chặn bot AI (GPTBot, PerplexityBot, ClaudeBot, Google-Extended) nếu muốn được trích dẫn trong câu trả lời AI.
- **Bổ sung (cùng ngày):** theo yêu cầu chủ dự án, bỏ dòng "Base" (vd. "Ho Chi Minh City, Vietnam; no US office") khỏi khối At a glance của trang US, Europe, Singapore, Dubai (Vietnam giữ). Commit `509c8a7`, deploy version `4c8c3847`, **đã verify live**.

### 2026-11-26 (Dọn code/dữ liệu không dùng)
- **Đã xoá:** `src/components/layout/Navbar.astro`, `NavbarReact.tsx`, `MobileMenu.astro` (thay bằng `NavbarFast.astro` từ 07/2026), `src/components/ui/Button.astro`, `src/layouts/ServiceLayout.astro` (không nơi nào import), hàm `getRecentPosts` (không ai gọi); gỡ thư viện `framer-motion`, `lucide-react` (chỉ NavbarReact dùng). `gsap` vẫn giữ (GlobalNetwork dùng).
- **Giữ lại có chủ đích:** `public/_routes.json` (sửa lỗi sitemap 404), 2 file khoá IndexNow `public/<hash>.txt` (một cho build, một cho SEO Content Studio), `public/images/Logo-Fintech24h.png` (URL công khai, có thể được dùng bên ngoài), `public/map-test.*` (công cụ nội bộ), `.backup-assets/` (logo gốc, ngoài git), tài liệu ở thư mục gốc.
- **Kiểm tra:** `astro check` 0 lỗi; build ra đủ 26 trang tĩnh như trước; so HTML 13 trang chính live vs preview `c603d303`: không khác gì ngoài uid ngẫu nhiên.
- **Phát hiện:** trên production, các trang tĩnh (About, Services, Contact, Careers…) đang **mất link "blog"** ở menu + footer vì lần build trước `isBlogAvailable()` trả false lúc build (WP không trả lời). Bản `c603d303` build lúc WP chạy nên link trở lại. Rủi ro này lặp lại mỗi khi build gặp WP chậm (kể cả Workers Builds tự build khi push) — nên cân nhắc cho trang tĩnh luôn hiện link blog.
- **Trạng thái:** commit `51e3e92`, deploy version `c603d303`, push main, **đã verify live** (các trang chính 200, link blog đã trở lại ở menu + footer trang tĩnh).

### 2026-11-28 (DealMakers: thêm Media Partner Crow Investing)
- **Đã làm:** thêm `Crow Investing` (`https://crowinvesting.com/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau CoinCarp. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/11/Crowinvesting.jpg` (400×400, huy hiệu tròn hình quạ trên nền vuông gần đen, không có chữ tên) được cắt theo hình tròn, thu về 256×256, giảm màu → `public/dealmakers/partners/crowinvesting.png` (17 KB).
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `b1155c6` (3 file ss3*.ts + `crowinvesting.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-11-28 (/author/phat-vo bị 404 lúc có lúc không)
- **Nguyên nhân:** `src/pages/author/[...path].astro` rewrite `/404` khi `getPostsByAuthor` trả rỗng; hàm này cũng trả rỗng khi lệnh gọi WordPress lỗi (rate limit / cache lạnh) → trang hồ sơ Phat Vo thỉnh thoảng 404.
- **Đã sửa:** với Phat Vo trang 1: thử lại 1 lần; nếu vẫn rỗng vẫn render hồ sơ, hiện "Publications could not be loaded right now…" + link blog, `Cache-Control: no-store`. Tác giả khác rỗng và trang vượt quá vẫn 404.
- **Kiểm tra:** giả lập WP lỗi trên dev → /author/phat-vo 200 + thông báo, page/2 và tác giả khác 404; preview `18117abe` các URL tác giả giống live; commit `45ac5c4`. Khi deploy, main đã có thêm commit DealMakers của phiên khác (`b1155c6`, `db5fa9a`, đã push) → build lại từ `db5fa9a` thành version `7919ebac` (gồm cả hai), deploy, **đã verify live**: /author/phat-vo 200 cả 8 lần, nội dung DealMakers mới vẫn còn.

### 2026-11-28 (DealMakers: 3 profile thật trong Qualified Listing Directory)
- **Đã làm:** đưa 3 profile thật lên đầu `directoryProfiles` (`ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, đã dịch đủ ar/zh), `illustrative: false`:
  - `Web3Job.work` — **sponsored: true** (nhãn Sponsored), category `partner`, liên hệ Phat Vo · Founder. Nguồn: web3job.work (/about, bài hợp tác với CMO Intern).
  - `Coinstori` — category `service`, Phat Vo · Founder & CEO. Nguồn: dự án `~/Desktop/coinstori-astro` (about.astro, PROJECT_HANDOFF.md).
  - `CMO Intern` — category `service`, liên hệ để "Editorial Team · Fintech24h ecosystem" (chưa có tên người phụ trách chính thức). Nguồn: cmointern.com + bài hợp tác trên web3job.work.
- `DirectoryProfile` thêm trường tuỳ chọn `logoUrl`, `websiteUrl`. `QualifiedDirectory.tsx`: hiện logo thay chữ viết tắt (ô danh sách + hộp chi tiết), hộp chi tiết có link "Visit website ↗" (ar/zh dịch) đặt cùng hàng với nhãn Sponsored; ghi chú ở cột lọc đổi thành "Profiles marked Example are illustrative…". Tiêu đề/đoạn giới thiệu section `#directory` ở 3 trang ss3 đổi từ "Example profiles" sang "Qualified profiles" + nói rõ thành viên thật xếp trước, profile có nhãn Example là mẫu.
- Logo (biểu tượng vuông 128×128 nền trong suốt) → `public/dealmakers/directory/{web3job,coinstori,cmo-intern}.png`: Web3Job từ `web3job.work/brand/icon-512.png` (bỏ nền ô tối), Coinstori cắt biểu tượng từ `coinstori-astro/public/logo-white.png`, CMO Intern cắt biểu tượng từ logo ngang trên cmointern.com (logo trong schema của cmointern.com là logo Blogger, không dùng).
- **Trạng thái:** astro check 0 lỗi, build thử local, xem trên dev server en (desktop + hộp chi tiết) và ar (mobile 375px). Chủ dự án đã duyệt; commit `db5fa9a` (QualifiedDirectory.tsx, 3 file ss3*.ts, 3 trang ss3 index.astro, 3 logo), push main, **đã verify live** en/ar/zh (cả 3 profile + logo có trên trang, 3 ảnh trả 200; ảnh cmo-intern lúc đầu trả 404 vài giây khi deploy đang lan, kiểm lại đã 200).
- **Việc còn lại:** xác nhận người liên hệ cho CMO Intern; các profile mẫu (illustrative) vẫn giữ.

### 2026-11-28 (Trang tác giả: thiết kế lại section bài viết)
- **Đã làm:** `src/pages/author/[...path].astro`: bỏ dòng thời gian 1 cột (2–3 bài/màn hình, nhãn giả kiểu `ID // WP_0…`). Mới: tiêu đề "Publications by {tên}" + số bài/số trang thật; bài nghiên cứu mới nhất dạng lớn + 3 bài nghiên cứu ngang; khối "DealMakers partner announcements" 8 ô gọn (bài thuộc dealmakers-pulse hoặc tiêu đề có "media partner"); "More on this page" lưới gọn phần còn lại (~12 bài/màn hình desktop). Bộ lọc All / Research & news / Partner announcements + chuyển Lưới/Danh sách bằng script nhỏ; không JS vẫn thấy đủ bài. Tiêu đề bài render dạng text (thay `set:html`). Thiết kế duyệt trên canvas "Phat Vo Author Publications".
- **Trạng thái:** `astro check` 0 lỗi; test bấm lọc/danh sách (Research 6, Partner 17, danh sách 23 bài, không lỗi console); dark/light, 1440/390; commit `600dc61`, deploy version `f30a1971`, push main, **đã verify live** (/author/phat-vo 200, page/99 vẫn 404, nội dung DealMakers mới vẫn còn).

### 2026-11-28 (Trang tác giả hiện "Publications could not be loaded")
- **Nguyên nhân:** WP chặn filter `author` của REST (redirect chống dò user) nên `getPostsByAuthor` quét 5 trang `id,author` ×100 bài mỗi lượt xem; cache fetch chỉ 3 phút → gọi WP liên tục, rate limiter LiteSpeed từ chối 1 lệnh → danh sách rỗng → hiện thông báo dự phòng.
- **Đã sửa (`src/lib/wordpress.ts`):** `getAuthorPostIds()` cache riêng danh sách ID (Workers Cache, key `__cache/author-post-ids-v2`, 30 phút + bản dự phòng 7 ngày); mỗi trang quét thử lại 2 lần (400/800ms); quét lỗi → dùng bản dự phòng. Lượt xem có cache chỉ 1 lệnh gọi WP (trước 6).
- **Kiểm tra:** preview `aff7d3f2` cache trống: lần đầu 3,5s đủ 404 bài, các lần sau 0,6–1s; page/2, /17 200, /99 404. Commit; deploy production chờ chủ dự án xác nhận.

### 2026-11-28 (DealMakers: thiết kế lại Qualified Listing Directory theo lưới ngang)
- **Đã làm:** làm theo bản thiết kế đã duyệt trên artifact "DealMakers Directory Redesign".
  - `QualifiedDirectory.tsx` viết lại: bỏ cột lọc dọc bên trái; hàng nút lọc dạng viên thuốc (cuộn ngang trên mobile) + ô tìm kiếm (tên/headline/about/thị trường/tag); lưới card 4 cột từ 1280px (8 card/trang), 3 cột 1024–1279px (6 card/trang), 2 cột tablet, 1 cột mobile; phân trang ‹ › + "1–8 of 13"; dòng giá Qualified Listing + link "List your company" dưới lưới.
  - Card: logo 60px + tên đặt ngang (tên dài xuống 2 dòng, không cắt), dấu tích xanh cho thành viên thật (`illustrative: false`), headline công ty (thay chức danh founder), nhóm + "Example" cho profile mẫu; tag **Sponsored** vàng đặc ở góc phải trên card.
  - Hộp chi tiết: headline dưới tên (bỏ dòng "người liên hệ · chức danh"), thêm khối "Request an introduction to {Công ty}" với 4 lựa chọn mục đích (Partnership / Use their services / More information / Investment; ar/zh dịch), nút "Request intro to {Công ty}"; bấm thì cuộn xuống form và ghi chú form tự điền "Interested in connecting with: {Công ty} ({người liên hệ}) — {mục đích}" (vẫn qua pipeline form DealMakers hiện có, không đổi backend).
  - `DirectoryProfile` thêm `headline?` (card dùng `about` nếu trống). Headline: Coinstori "Connect & Share Blockchain Era", Web3Job.work "Web3 Jobs: Blockchain, Crypto & DeFi Careers" (theo chủ dự án), CMO Intern "Marketing Insights & Career Tips for Marketers" (tiêu đề site cmointern.com). Giữ tiếng Anh ở cả 3 bản vì là slogan thương hiệu.
  - Section `#directory` ở 3 trang ss3 nới khung `max-w-6xl` → `max-w-7xl`.
- **Trạng thái:** astro check 0 lỗi, build thử local, xem trên dev server en (1024px, hộp chi tiết, nút giới thiệu điền đúng ghi chú) và ar (mobile 375px, không tràn ngang). Chủ dự án đã duyệt; commit `6d5dfeb` (QualifiedDirectory.tsx, 3 file ss3*.ts, 3 trang ss3 index.astro), push main, **đã verify live** en/ar/zh (lưới mới + headline mới có trên trang). Lưu ý: lần push này đẩy kèm commit `9925627` của phiên khác (cache author post-ID scan) đang nằm sẵn trên main local.
- **Việc còn lại (đề xuất):** form yêu cầu giới thiệu riêng (gửi thẳng tới pipeline Apps Script với cột "profile được yêu cầu" + "mục đích") thay vì dùng chung form Apply.

### 2026-11-28 (DealMakers: form "Yêu cầu giới thiệu" riêng + pipeline Apps Script riêng)
- **Đã làm:**
  - `QualifiedDirectory.tsx`: trong hộp chi tiết profile, khối "Request an introduction to {Công ty}" giờ là **form gửi thẳng** (không còn đẩy sang form Apply to Join): chọn mục đích (Partnership / Use their services / More information / Investment), Họ tên*, Email*, Công ty*, Telegram (tuỳ chọn), Lời nhắn (gợi ý đổi theo mục đích), ô bẫy bot `companyWebsite`. Gửi qua `submitLead(..., 'dealmakers-ss3-intro-request')` cùng webhook Apps Script hiện có; payload thêm `targetCompany/targetSlug/targetContact/targetWebsite/intent (luôn tiếng Anh)/locale/pageUrl`. Gửi xong hiện trạng thái "Request sent" ngay trong hộp. Dịch đủ en/ar/zh. Sự kiện GTM `dealmakers_ss3_request_introduction` (label = slug, intent).
  - `workers/apps-script/Code.gs`: nhánh mới `formType === 'dealmakers-ss3-intro-request'` → `handleIntroRequest_`: chặn bot (honeypot) + kiểm tra email, ghi sheet mới **"DealMakers Intro Requests"** (cột: thời gian, trạng thái [🟡 New / 📨 Forwarded to company / ✅ Introduced / ❌ Declined], công ty được yêu cầu, mục đích, người yêu cầu, công ty, email, telegram, lời nhắn, người liên hệ của công ty, slug, ngôn ngữ, trang), Telegram **mẫu khác hẳn** (mở đầu "🤝🤝🤝 INTRODUCTION REQUEST 🤝🤝🤝 · not a membership application", dòng đầu là "🎯 Wants to meet: {Công ty}" + mục đích), email tiêu đề "🤝 Intro request → {Công ty} (from {Tên})". Dùng chung bot/chat Telegram, chung file Sheet, chung EMAIL_TO. Đã chạy thử bằng mock Node (ghi đúng sheet, đúng tin Telegram, honeypot bị chặn).
- **Trạng thái:** astro check 0 lỗi, build thử local, thử form trên dev server (đã chặn fetch, không gửi lead thật): báo lỗi khi thiếu trường, payload đúng, hiện "Request sent". Chủ dự án đã duyệt; commit `44013f2` (QualifiedDirectory.tsx + Code.gs), push main, **đã verify live** en/ar/zh (bundle mới có formType `dealmakers-ss3-intro-request`). Apps Script trên Google **chưa** cập nhật (xem dòng dưới).
- **⚠️ BẮT BUỘC sau khi push:** chủ dự án phải dán `workers/apps-script/Code.gs` mới vào Apps Script (điền lại TELEGRAM_TOKEN/CHAT_ID/JOB_DRIVE_FOLDER_ID thật) → Deploy → Manage deployments → Edit → **New version** (giữ URL /exec). Trước khi làm, yêu cầu giới thiệu vẫn được nhận nhưng rơi vào nhánh chung (sheet "Leads" + tin Telegram lead thường), không mất dữ liệu.

### 2026-11-29 (Thiết kế lại trang /services/kol-marketing/)
- **Đã làm:** `src/pages/services/kol-marketing.astro` viết lại phần giao diện theo canvas "KOL Marketing Page Redesign" chủ dự án duyệt: tông trắng chủ đạo (nút chính trắng/đen theo theme, CTA đảo màu), số thứ tự section 01–10 chữ gradient, chữ ngắn, icon SVG, hero có bảng chấm điểm KOL minh hoạ tự chạy (vòng 8s) + dải tên nền tảng chạy ngang; mục: Ground rules, The problem (giữ đoạn định nghĩa "crypto KOL marketing agency"), Types (thêm dòng từ khoá NFT/fintech/Web3 influencer marketing), Vetting, Process (đường nối tự vẽ), Campaigns + Reporting, Markets (tên đầy đủ + cờ `/images/flags/*.svg`), From the blog (3 bài có ảnh), FAQ (details, đủ 10 câu khớp schema), CTA + Pair with. Một file responsive (điện thoại: thẻ vuốt ngang, nút xếp dọc); hiệu ứng reveal 1 lần qua IntersectionObserver, ẩn chỉ khi `scripting: enabled`, tắt hết khi reduced-motion. Bỏ dùng `KolCtaSection` trên trang này (trang chủ vẫn dùng). Giữ nguyên title, meta, H1, schema Service + FAQ.
- **Lưu ý thương hiệu:** trang này giảm gradient xanh tím theo yêu cầu chủ dự án (chỉ còn ở số thứ tự), khác quy tắc chung trong CLAUDE.md.
- **Kiểm tra:** `astro check` 0 lỗi; chụp 1440/834/390 dark + light, không lỗi console, không tràn ngang; preview `6df75adf`: 1 H1, 10 FAQ schema = 10 câu hiển thị, canonical đúng. Commit `c0d16d0`, deploy version `6df75adf` (gồm cả commit DealMakers `44013f2` và sửa trang tác giả `9925627`), push main, **đã verify live**.

### 2026-11-29 — Homepage hero redesign (white liquid glass + galaxy)
- **Đã làm:** viết lại `src/components/sections/HeroSection.astro` theo canvas đã duyệt (https://claude.ai/artifact/1e2D98oUBtMBuLZgMyYFjh). Nội dung giữ nguyên. Đơn sắc trắng/bạc: "Marketing Authority" là dòng chính (gradient bạc chạy + vệt sáng), từ sau "in" xoay vòng Blockchain → Fintech → Web3 → Crypto (chỉ CSS; crawler/screen reader đọc "in Blockchain" qua sr-only), 6 dịch vụ bay quỹ đạo elip quanh tiêu đề từ lg trở lên (mờ ở dải giữa), dưới lg là dải chip chạy ngang. Nền thiên hà xoay rất chậm, tinh vân, sao lấp lánh, sao băng; bỏ lưới và orb màu. Khung kính liquid glass cho nhãn, nút Telegram, chip, thanh số liệu. Có tông sáng (nền trắng, chữ mực, kính trắng, nút chính màu mực). Tắt hết chuyển động khi prefers-reduced-motion. Bỏ JS đếm số 12+ (không còn client JS trong hero).
- **Vì sao:** chủ dự án yêu cầu hero sáng tạo hơn, chữ key nổi bật, chuyển động liên tục; sau đó yêu cầu bớt sặc sỡ, chuyển sang trắng + liquid glass.
- **Trạng thái:** commit `c944ca2`; preview version `6ecfc82c` đã verify (dark/light, 1440/1100/834/390, không overflow, không lỗi console). Đã deploy production (version `6ecfc82c` 100%), push main, verify live dark/light 1440/390.
- **Việc còn lại:** không.

### 2026-12-03 (DealMakers: thêm Media Partner CryptoInsite)
- **Đã làm:** thêm `CryptoInsite` (`https://crypto-insite.com/en/`) vào cuối `mediaPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Crow Investing. Logo gốc `https://fintech24h.com/wp-content/uploads/2026/12/CryptoInsite_logo.png` (788×170, chữ đỏ nền trong suốt) được cắt sát viền + giảm màu → `public/dealmakers/partners/cryptoinsite.png` (754×148, 11 KB).
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `928ff03` (3 file ss3*.ts + `cryptoinsite.png`), push main, **đã verify live** en/ar/zh (logo có trên trang, ảnh trả 200).

### 2026-12-03 — "Trusted by" section redesign (white liquid glass + galaxy)
- **Đã làm:** viết lại `src/components/sections/TrustBar.astro` theo canvas đã duyệt (https://claude.ai/artifact/EAkiK1Gdv7QT9TjLDMa42f). Nội dung giữ nguyên (22 logo từ `src/data/clients.ts`, 4 huy hiệu nền tảng, tiêu đề). "200+" là điểm nhấn (gradient bạc chạy + vệt sáng + gạch chân). Logo nằm trong ô kính trắng, 2 hàng chạy ngược chiều (danh sách nhân đôi, translateX -50%), dừng khi hover. Nền thiên hà xoay chậm. Có tông sáng (logo trắng ép thành silhouette tối như cũ), tablet và mobile (huy hiệu lưới 2×2). Tắt chuyển động khi prefers-reduced-motion. Không dùng `.marquee-track` toàn cục nữa (keyframes riêng `trust-*`).
- **Trạng thái:** commit `115d85e`; preview version `044a9789` đã verify dark/light 1440/1100/834/390 (không overflow, không lỗi). CHƯA deploy production — chờ chủ dự án nói "deploy".
- **Việc còn lại:** deploy production khi được duyệt.

### 2026-12-03 — Trang /services/pr-media/ thiết kế lại (giữ hero)
- **Đã làm:** viết lại phần dưới hero của `src/pages/services/pr-media.astro` theo canvas đã duyệt (https://claude.ai/artifact/KQpWUQycX8vvLUfcCprWbC). Hero (`PrCtaSection isHero`) GIỮ NGUYÊN. Phần còn lại dùng ngôn ngữ trang KOL: nhãn đánh số 01–10 gradient, icon SVG, ô kính, chuyển động nhẹ, cộng thêm chất "tờ báo": mẩu báo cắt giấy kem (02) và thẻ "Our ground rules" (07). Dải desk chạy ngang; Media map là tab (5 panel luôn nằm trong DOM, script chỉ bật/tắt `.is-on`, có điều hướng phím mũi tên); quy trình là timeline (ngang desktop, dọc mobile); thị trường có cờ (`/images/flags/*.svg`), carousel trên mobile; FAQ giữ `<details>` + `set:html` (link nội bộ trong câu trả lời giữ nguyên). Mô tả dịch vụ/quy trình/loại dự án/chỉ số được rút ngắn; schema, H1, FAQ gốc, anchor text SEO các trang thị trường không đổi. Có tông sáng; mẩu báo luôn màu kem ở cả hai tông.
- **Trạng thái:** commit `c34a0f1`; preview version `3d3ea23c` đã verify dark/light 1440/390 (không overflow, không lỗi console, tab chạy, 1 H1). Đã deploy production (version `3d3ea23c` 100%, gồm cả TrustBar `115d85e`), push main, verify live.
- **Việc còn lại:** không.

### 2026-12-03 — Đồng bộ màu tiêu đề section trang chủ (key-silver)
- **Đã làm:** thêm class `.key-silver` ở cuối `src/styles/global.css` (bạc chảy chậm ở tông tối, mực→xám xanh ở tông sáng; các section nền midnight như KolCtaSection giữ bản bạc ở cả tông sáng; tắt chuyển động khi reduced-motion). Thay nửa chữ nhấn cyan/cam/tím của tiêu đề: ServicesGrid ("Marketing Solutions"), GlobalNetwork ("Local Impact."), CaseStudyWidget, ProcessSection ("Growth Funnel"), BlogHighlight ("Marketing Intel"), KolCtaSection (2 chỗ), FooterLeadForm ("Web3 Project?"). Đồng bộ với tiêu đề hero và "Trusted by". Các trang blog (`gradient-text-cyan`) và các nhãn eyebrow nhỏ KHÔNG đổi.
- **Trạng thái:** commit `bcfb573`; preview version `3ce0aa4d` đã verify dark/light 1440/390. Đã deploy production (version `3ce0aa4d` 100%), push main, verify live.
- **Việc còn lại:** hỏi chủ dự án có muốn đổi cả trang blog và các trang dịch vụ khác không.

### 2026-12-03 — Trang /services/business-development/ thiết kế lại
- **Đã làm:** viết lại toàn bộ `src/pages/services/business-development.astro` theo canvas đã duyệt (https://claude.ai/artifact/QzByrBc2AgHoy56iXtJahC). Hero bạc/kính trên nền thiên hà xoay chậm, H1 `key-silver`, sơ đồ mạng lưới "Your Project" + 6 loại đối tác (đường nối tính từ toạ độ trong frontmatter, có tia sáng chạy; bản mobile riêng 358×400), 3 dòng trạng thái luân phiên. Các section: 01 basics (chip đối tác), 02 market realities (5 thẻ), 03 services (bento, thẻ "Exchange listing readiness" lớn), 04 framework (bậc thang đi lên trên desktop, dọc trên mobile), 05 straight talk (cam kết vs không thể hứa, gạch ngang chạy), 06 checklist niêm yết sàn (bấm tick, thanh tiến độ 0–5, chỉ minh hoạ), 07 thị trường có cờ (carousel mobile), banner DealMakers' Club, 08 FAQ (`<details>` + `set:html`, link nội bộ giữ nguyên), 09 pair/reading. H1/schema/FAQ gốc/anchor text SEO giữ nguyên; mô tả được rút ngắn. Có tông sáng; tắt chuyển động khi reduced-motion.
- **Trạng thái:** commit `0494d02`; version `f6307ade` đã verify preview rồi deploy production 100% (chủ dự án nói "apply và deploy"), push main, verify live dark/light 1440/390 + tick checklist.
- **Việc còn lại:** không.

### 2026-12-06 — Trang riêng /growth-os (Fintech24h Growth OS, noindex, cho reviewer AWS Activate / NVIDIA Inception)
- **Đã làm:** thêm `src/pages/growth-os.astro` (9 section: hero, problem, how-it-works 5 bước, 10 module AI có badge In development/Planned, kiến trúc AWS dạng lớp HTML/CSS + danh sách công nghệ, security, roadmap 3 phase không ngày, about, CTA; JSON-LD Organization legalName + SoftwareApplication; dock CTA trên mobile; reveal tiến bộ, tắt JS vẫn thấy hết nội dung). `BaseLayout.astro` thêm prop `robots` (trang này dùng `noindex, nofollow`). `public/_headers` thêm `X-Robots-Tag: noindex, nofollow` cho `/growth-os`, `/growth-os/`, `/growth-os/*`. `astro.config.mjs` loại `/growth-os` khỏi sitemap. Thêm `/growth-os` vào `public/_redirects`, `public/_routes.json`, `TRAILING_SLASH_PATHS` ở `src/middleware.ts` (giống các trang tĩnh khác). Footer: `© năm Fintech24h Joint Stock Company`. KHÔNG thêm vào nav, KHÔNG chặn trong robots.txt (cố ý, để bot reviewer fetch được).
- **Vì sao:** chủ dự án gửi prompt dựng trang sản phẩm cho hồ sơ AWS Activate / NVIDIA Inception. Quy tắc cứng: không số liệu/khách hàng/logo/ROI bịa, mọi tính năng phải gắn nhãn trạng thái. Trạng thái từng module (In development vs Planned) do AI tự gán, chủ dự án cần xác nhận lại.
- **Trạng thái:** `npm run build` xanh, dist có meta robots noindex, sitemap không chứa growth-os, đã xem dev server desktop + mobile 375. CHƯA commit, CHƯA deploy, CHƯA curl live.
- **Việc còn lại:** sau deploy chạy `curl -sI https://fintech24h.com/growth-os/` kiểm 200 + `x-robots-tag`; kiểm `/growth-os` (không slash) 301 sang có slash; xác nhận nhãn trạng thái module; thêm địa chỉ tên miền AWS/NVIDIA thật nếu có. Lưu ý: `postbuild` IndexNow trả 403 (đã có từ trước, không liên quan).

### 2026-12-06 (2) — /growth-os khớp hồ sơ NVIDIA Inception + sửa 404 live
- **Đã làm:** `growth-os.astro`: định vị lại "fintech, AI and SaaS companies" (bỏ blockchain/Web3/crypto/TGE/on-chain/Telegram/Discord), KOL → influencer, bỏ module On-chain, còn 9 module (Budget Optimizer, Sentiment Intelligence, Knowledge Base (RAG)...), thêm nhóm "NVIDIA technology (planned)", roadmap Phase 3 "tech companies and partner agencies", thêm section Team (Phat Vo, Gemi Global). `src/pages/404.astro`: xoá dòng "200+ Web3 & AI brands" (số liệu không kiểm chứng).
- **Vì sao:** lúc đó `/growth-os` trên live trả 404 vì phiên trước chưa commit/deploy; chủ dự án yêu cầu khớp hồ sơ NVIDIA Inception.
- **Trạng thái:** build xanh; commit + push main (xem verify live bên dưới nếu có).
- **Việc còn lại:** phần layout dùng chung (schema Organization trong BaseLayout, RSS title, nav/footer) vẫn nhắc Blockchain/Web3/KOL vì là toàn site, chưa đổi theo yêu cầu "trên trang này".

### 2026-12-06 (3) — /growth-os: bỏ chữ Blockchain/Web3/KOL ở phần layout dùng chung (chỉ trên trang này)
- **Đã làm:** `BaseLayout.astro` thêm prop `neutralBrand` (schema Organization mô tả trung tính, bỏ link RSS autodiscovery); `Footer.astro` đổi tagline và ẩn cột link dịch vụ/thị trường khi path bắt đầu `/growth-os`; `growth-os.astro` bật `neutralBrand`; `_headers` bỏ dòng `/growth-os/` trùng (tránh header X-Robots-Tag lặp). Các trang khác không đổi.
- **Trạng thái:** build xanh, commit + push main.
- **Việc còn lại:** navbar (mega menu có "kol marketing") vẫn dùng chung toàn site, chưa ẩn trên /growth-os.

### 2026-12-06 (4) — /growth-os: header/footer riêng tối giản + trắng đen
- **Đã làm:** `BaseLayout.astro` thêm prop `minimal` (bỏ NavbarFast + Footer; trang tự render), và không áp theme sáng ở `/growth-os`. `growth-os.astro`: header riêng (logo → /growth-os/, nhãn "Growth OS", anchor links, nút Request early access, menu `<details>` trên mobile), footer pháp lý riêng, bỏ chips nav, bỏ câu "Learn more about the agency", heading kiến trúc "Designed for AWS and GPU-accelerated AI", bảng màu trắng đen (biến CSS scope `.go`; badge Planned = viền nét đứt xám). `Footer.astro` hoàn lại như cũ (chỉ giữ © Joint Stock Company). Các trang khác giữ header/footer cũ.
- **Trạng thái:** build xanh, HTML không còn KOL/crypto/blockchain/Web3/token/DeFi/NFT/on-chain/TGE; commit + push main.

### 2026-12-07 — Trang /services/community-growth/ thiết kế lại (bỏ xanh tím, kính trắng)
- **Đã làm:** viết lại toàn bộ `src/pages/services/community-growth.astro` theo canvas đã duyệt (https://claude.ai/artifact/StmqteUojFGSuq9T9Lug4D). Bỏ xanh/tím; trắng/bạc + liquid glass như trang chủ/KOL/PR/BD. Hero: thiên hà xoay chậm, H1 `key-silver`, khung chat `#general` MINH HOẠ (tin nhắn hiện lần lượt, ghi "LIVE · ILLUSTRATIVE", decorative aria-hidden), 3 ô kênh. Sections: 01 basics, 02 chat Client/Fintech24h, 03 services bento (Telegram/Discord là 2 thẻ lớn), 04 funnel LVL 1–4 (thanh XP sáng dần), 05 Telegram vs Discord (2 khung kính, dùng `<dl>`, KHÔNG còn `<table>`), 06 theo loại dự án, 07 đo lường + ground rules (kính trắng thay thẻ viền gradient), banner DealMakers' Club, 08 thị trường có cờ (carousel mobile), 09 FAQ kiểu kênh Discord (`<details>` + danh sách chủ đề bên trái mở đúng câu, script nhỏ), 10 pair/reading. H1/schema/10 câu FAQ gốc/link Dubai trong FAQ/anchor text SEO giữ nguyên. Có tông sáng; tắt chuyển động khi reduced-motion.
- **Trạng thái:** commit `68bae17`; version `2ffffce2` đã verify preview rồi deploy production 100% (chủ dự án nói "apply và deploy"), push main, verify live dark/light 1440/390 + FAQ topic.
- **Việc còn lại:** không. (Các trang dịch vụ còn lại chưa làm lại: ai-marketing, event-marketing, custom-solutions.)

### 2026-12-09 — Form liên hệ: thêm Custom Solutions + bộ chọn kính (bottom sheet trên điện thoại)
- **Đã làm:** (1) `ServiceInquiryForm.tsx` thêm dịch vụ "Custom Solutions" vào danh sách. (2) Sửa lỗi cũ: các trang truyền `defaultService` kiểu "PR Campaigns"/"KOL Marketing"/"Community Growth"… không khớp nhãn option nên ô dịch vụ không được chọn sẵn → thêm bảng `serviceAliases` map sang đúng nhãn. (3) Thay 2 `<select>` native (Service of Interest, Estimated Monthly Budget) bằng component mới `src/components/ui/GlassSelect.tsx`: trên điện thoại là bottom sheet kính nền đặc (tay nắm, tiêu đề, nút đóng, hàng 54px, dấu tích), trên desktop là dropdown dưới ô (tự lật lên nếu hết chỗ), render qua portal, khóa cuộn nền khi mở, bàn phím (↑↓ Home End Enter Esc Tab) + ARIA listbox, tông sáng/tối. Keyframes `gs-*` thêm cuối `global.css`.
- **Trạng thái:** commit `e8b48bb`; preview version `4b323d2b` đã verify (mở, chọn bằng bàn phím, 7 lựa chọn, dark/light, 390/1440). Đã deploy production (version `4b323d2b` 100%), push main, verify live. Form này dùng chung ở trang chủ, /contact, /about, các trang dịch vụ và trang thị trường.
- **Việc còn lại:** trang /services/custom-solutions/ có form riêng (không dùng ServiceInquiryForm) nên chưa đổi.

### 2026-12-11 (DealMakers: thêm KOL Partner BlockLens Daily)
- **Đã làm:** thêm `BlockLens Daily` (@BlockLensDaily, X `https://x.com/BlockLensDaily`) vào cuối `kolPartners` trong `ss3.ts`/`ss3.ar.ts`/`ss3.zh.ts`, sau Erik Hodler. Nhãn suy từ bio X ("Crypto & Web3 in focus. News, event highlights & industry stories. Independent media.", ~33,4 N follower, bài chủ yếu giải thích dự án): markets Global/عالمي/全球; topics Crypto & Web3 news, Project explainers (ar: أخبار الكريبتو وWeb3، شرح المشاريع; zh: 加密与 Web3 新闻、项目解读). Ảnh `https://fintech24h.com/wp-content/uploads/2026/12/blocklens.png` (1556², logo trên nền cam) thu về 400×400 → `public/dealmakers/kol/blocklensdaily.jpg`.
- **Trạng thái:** đã build thử local và xem trên dev server. Chủ dự án đã duyệt; commit `c69b65c` (3 file ss3*.ts + `blocklensdaily.jpg`), push main, **đã verify live** en/ar/zh (thẻ có trên trang, ảnh trả 200).

### 2026-12-11 (2) — Trang /services/custom-solutions/ thiết kế lại (kính trắng/bạc, cảnh quả cầu quỹ đạo)
- **Đã làm:** viết lại `src/pages/services/custom-solutions.astro` theo canvas đã duyệt (https://claude.ai/artifact/WwGavCsZr5HNtRTZDBJZBR). Hero: thiên hà xoay chậm, H1 `key-silver`, câu "I am looking for a… program" với 3 chip mở bộ chọn kính (bottom sheet <640px, dropdown desktop, bàn phím/ARIA; thay `<select>` native), cảnh trang trí thuần CSS (quả cầu kính, 3 quỹ đạo, 6 kênh bay theo `offset-path`, 2 thẻ nổi ROADMAP/ONE TEAM chỉ hiện desktop; mobile thu nhỏ còn icon). 3 thẻ phase có hình minh hoạ SVG động (sóng/đường bay/cột). Giữ nguyên: H1, schema Service+FAQ, 8 FAQ + link, 7 nhóm module + cart nổi, form RFP gửi qua `submitLead(...,'Custom Solutions RFP',...)`. Có tông sáng, tablet/mobile, tắt chuyển động khi reduced-motion.
- **Trạng thái:** build xanh, kiểm tra local desktop/mobile (không tràn ngang, picker + cart chạy, 0 lỗi console); commit `64a9dab`, preview `6d36cca6` (picker chạy, 0 lỗi CSP) rồi deploy production 100%, push main, **đã verify live**.
- **Việc còn lại:** các trang dịch vụ chưa làm lại: ai-marketing, event-marketing.
