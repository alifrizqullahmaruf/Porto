# Portofolio Alif — Dokumentasi Desain & Teknis

> Analisis akurat berdasarkan `PorofolioALIF.png` — diperbarui setelah review mendetail

---

## 1. Struktur Hirarki — Urutan Section (SESUAI DESAIN)

```
<main>
  ├── <Navbar />        — Overlay nav: ABOUT | CUSTOMERS | PROJECTS | CONTACT
  ├── <Hero />          — Full-screen: chrome title + portrait + CTA ✅
  ├── <Icons />         — Marquee icon stack (rotated) ✅
  ├── <AboutMe />       — Floating tech logos + bio center ✅
  ├── <Services />      — White bg, numbered service list ✅
  ├── <Projects />      — Dark bg, 2-col numbered card grid + VIEW ALL btn ✅
  ├── <Testimonials />  — Avatar row + review list ✅
  ├── <Contact />       — LET'S GET IN TOUCH form ✅
  └── <Footer />        — ALIF RIZM besar + 3D shapes + copyright bar ✅
</main>
```

> ⚠️ **Koreksi kritis sebelumnya**: `Projects` sempat berada sebelum `AboutMe` dan `Services`.
> Urutan sudah diperbaiki sesuai desain.

---

## 2. Analisis Visual Per Section

### Navbar
- Layout: `justify-between`, horizontal, transparent
- Konten: `ABOUT | CUSTOMERS | PROJECTS | CONTACT`
- Font: Integral CF, uppercase, white, `text-2xl`
- Posisi: `absolute top-0 z-50` — overlay di atas Hero
- Margin horizontal: `mx-[207px]` (lebih lebar dari section lain yang `px-[113px]`)

### Hero
- Background: pure `#000000`
- **Heading**: `HI, IM ALIF` — `text-[250px]`, chrome gradient text (gelap ke abu), full width centered, `top-[-5%]`
  > ⚠️ Tidak ada apostrophe — code & desain: `HI, IM ALIF`
- **Portrait**: foto centered, `w-[85%]`, absolute bottom, `z-10`, `left-1/2 -translate-x-1/2`
- **Left**: teks "Web3 Front End Developer:" fuchsia + deskripsi white, `max-w-[390px]`, `left-[113px]`, `z-20`
- **Right**: tombol `CONTACT US` gradient border, `right-[113px]`, `z-20`
- **Bottom fade**: `h-32`, gradient `from-background to-transparent`, `z-20`

### Icons Marquee
- Container: `w-[130vw] -ml-[15vw] rotate-3 py-6` → efek miring
- Border: `border-t border-white/10`
- Tech icons (devicon classes) — 9 ikon: React, GitHub, Flutter, HTML5, CSS3, JavaScript, Tailwind, Python, Slack
- Label ikon: `text-xs uppercase tracking-widest` Integral CF di bawah tiap ikon
- `react-fast-marquee` arah kiri, `speed=50`, `gradient={false}`, `pauseOnHover`

### About Me
- Background: `#0D0D0D`
- Layout: full center text + 4 logo di pojok (Next.js TL, React TR, Tailwind BL, Figma BR)
- Heading: `ABOUT ME` — Integral CF, `text-8xl`, extrabold
- Body: max-w ~500px, `text-white/80`
- CTA: `CONTACT US` gradient border button

### Services
- **Background: putih** (`bg-white`) — satu-satunya section dengan bg terang
- Heading: `SERVICES` — Integral CF, `text-8xl`, hitam
- List (Flexbox `flex-col`, `divide-y divide-black/10`):
  - `01` FRONT DEVELOPMENT
  - `02` WEB UI/UX DESIGN
  - `03` SMART CONTRACT INTEGRATION
- Hover: nomor berubah fuchsia + judul slide kanan `translateX`

### Projects ✅ (diperbaiki dari marquee ke grid)
- Background: `#0D0D0D`
- Padding: `py-24 px-28.25`
- **Header row**: `PROJECTS` heading kiri (`text-8xl`) + `VIEW ALL PROJECTS →` btn-gradient-border kanan
- **Layout: responsive 2-column card grid** (`grid-cols-1 lg:grid-cols-2`, `gap-6`)
- **4 proyek**:
  | Num | Title | Tag |
  |-----|-------|-----|
  | 01 | KOCHENG | Branding |
  | 02 | PETLOVE | Web Design |
  | 03 | FAKE ANGEL | NFT |
  | 04 | VAN GO | Web3 |
- **Tiap card**:
  - Nomor `01`–`04` (`text-white/30`) + nama proyek (`text-2xl`) + tag pill fuchsia border
  - `VIEW PROJECT →` text kanan atas card, hover fuchsia
  - Thumbnail grid `3 kolom × 2 baris` (6 gambar per card via `picsum.photos` placeholder)
  - Hover: `border-fuchsia-500/40` + judul fuchsia + `scale-105` thumbnail
- Card border: `border-white/10`, `rounded-2xl`, `p-6`
- Animasi: `whileInView opacity 0→1, y 40→0`, stagger `delay: index * 0.1`

### Testimonials ✅ (diperbaiki dari grid cards)
- Background: `#0D0D0D`
- Padding: `py-24 px-28.25`
- Heading: `What Clients Are Saying 😊` — emoji di akhir, Integral CF, `text-6xl`, `leading-tight`, 2 baris
- **6 testimonial**: Sarah K., Marcus L., Rina T., David W., Aisha M., Jono R.
- **Avatar row**: flex wrap, circles `w-16 h-16 rounded-full`, `border-white/20` → `hover:border-fuchsia-500`, stagger animation
- **Review list**: `flex-col divide-y divide-white/10`, setiap baris:
  - Avatar kecil `w-12 h-12 rounded-full`
  - `w-48`: nama (`font-semibold text-sm white`) + role (`text-xs fuchsia-400`)
  - Teks review `text-white/60 text-sm`, `flex-1`
  - Hover: `bg-white/2`

### Contact — Let's Get in Touch
- Background: `#0D0D0D`
- Layout: 2 kolom — kiri: heading + email, kanan: form
- Heading: `LET'S GET IN TOUCH` — Integral CF, `text-7xl`, 3 baris
- Form fields: Full Name, Email (row 2-col), Phone, Message textarea
- Submit: `SEND` — `.btn-gradient-border`

### Footer ✅ (diperbaiki — brand besar sesuai desain)
- Background: `#0D0D0D`
- Padding: `pt-24 pb-10 px-28.25`
- **Brand heading**: `ALIF` / `RIZM` dua baris — Integral CF, `text-[120px] xl:text-[160px]`, white, `leading-none`
- **Shapes cluster** di kanan dalam `relative w-64 h-64`:
  - Star kiri atas — `w-90` — `rotate 360, 12s`
  - Circle tengah kanan — `w-80` — `rotate -360, 16s`
  - Square bawah kiri — `w-80` — `rotate 360, 10s`
  - Star kecil bawah kanan — `w-55` — `rotate -360, 8s`
- **Copyright bar**: `border-t border-white/10 mt-10 pt-6`, kiri: `© YEAR ALIF RIZM. ALL RIGHTS RESERVED.`, kanan: `WEB3 FRONT END DEVELOPER`
- Semua teks copyright: Integral CF, `text-white/30 text-xs tracking-widest`

---

## 3. Skema Warna

| Token | Nilai | Penggunaan |
|-------|-------|-----------|
| Background | `#0D0D0D` | Semua section kecuali Services |
| Services bg | `#FFFFFF` | Hanya section Services |
| Text utama | `#EDEDED` | Body text |
| Fuchsia accent | `#f857a6` / `#e879f9` | CTA button, highlight, tags |
| Chrome gradient | `#6b6b6b → #1a1a1a` | Hero `HI, I'M ALIF` |
| Card border | `white/10` | Project cards, review list |
| Overlay hover | `rgba(0,0,0,0.6)` | (dihapus dari Projects, sudah pakai grid) |

---

## 4. Tipografi

| Peran | Font | Berat |
|-------|------|-------|
| Display / heading besar | Integral CF (`--font-integral`) | 800 extrabold |
| Body / form | Montserrat (`--font-montserrat`) | 400–600 |
| Tags / labels / nav | Integral CF | 400–700 uppercase |

---

## 5. Komponen UI — Status Final

| Komponen | Status | File |
|----------|--------|------|
| `<Navbar />` | ✅ Sesuai desain | `Layouts/Navbar.tsx` |
| `<Hero />` | ✅ Sesuai desain | `Layouts/Hero.tsx` |
| `<Icons />` | ✅ Sesuai desain | `Layouts/Icons.tsx` |
| `<AboutMe />` | ✅ Sesuai desain | `Layouts/AboutMe.tsx` |
| `<Services />` | ✅ Sesuai desain | `Layouts/Services.tsx` |
| `<Projects />` | ✅ Diperbaiki — grid 2 col + VIEW ALL btn | `Layouts/Projects.tsx` |
| `<Testimonials />` | ✅ Diperbaiki — avatar row + review list | `Layouts/Testimonials.tsx` |
| `<Contact />` | ✅ Sesuai desain | `Layouts/Contact.tsx` |
| `<Footer />` | ✅ Diperbaiki — ALIF RIZM besar + shapes | `Layouts/Footer.tsx` |
| `<BtnContact />` | ✅ Sesuai desain | `BtnContact.tsx` |

---

## 6. Rekomendasi Teknis & Animasi

### Package yang Dipakai
```json
{
  "motion": "^12.33.0",    // whileInView scroll reveal — dipakai di semua section baru
  "gsap": "^3.14.2"        // tersedia untuk timeline kompleks / parallax Hero jika diperlukan
}
```

### Pattern Scroll Reveal (standar semua section)
```tsx
import { motion } from "motion/react";

<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  viewport={{ once: true }}
>
  ...
</motion.div>
```

### Pattern Stagger (untuk list items)
```tsx
{items.map((item, i) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, delay: i * 0.07 }}
    viewport={{ once: true }}
  />
))}
```

### Layout Engine per Section
| Section | Engine | Alasan |
|---------|--------|--------|
| Services | Flexbox `flex-col` | List vertikal |
| Projects | CSS Grid `grid-cols-1 lg:grid-cols-2` + nested `grid-cols-3` | Responsive 2-col cards, 3-col thumbnails |
| Testimonials | Flexbox `flex-col` + `divide-y` | Review list vertikal |
| Contact | Flexbox `flex-col lg:flex-row` | Responsive 2 kolom |
| About Me logos | Position `absolute` | Logos di pojok bebas |
| Footer shapes | Position `absolute` relatif ke container | Scattered cluster |

---

## 7. Koreksi yang Dilakukan (changelog)

| # | Yang Diubah | Dari | Ke |
|---|-------------|------|----|
| 1 | Urutan section | Projects sebelum AboutMe | Projects setelah Services |
| 2 | Projects layout | Dual-row `react-fast-marquee` | 2-col card grid + VIEW ALL btn |
| 3 | Testimonials layout | Grid 3-col review cards | Avatar row + vertical review list |
| 4 | Footer brand | `Logo.png` kecil | `ALIF RIZM` text 120–160px + shapes cluster |
| 5 | `next.config.ts` | Hanya `picsum.photos` | Tambah `i.pravatar.cc` |
| 6 | Dokumentasi Navbar | Margin tidak tercatat | Tambah `mx-[207px]` detail |
| 7 | Dokumentasi Hero heading | `HI, I'M ALIF` | Dikoreksi ke `HI, IM ALIF` (no apostrophe) |
| 8 | Dokumentasi Icons | Tidak ada daftar ikon | Tambah 9 ikon spesifik + border + label detail |
| 9 | Dokumentasi Projects | Tidak ada nama proyek | Tambah 4 proyek: KOCHENG, PETLOVE, FAKE ANGEL, VAN GO |
| 10 | Dokumentasi Testimonials | Deskripsi minimal | Tambah 6 nama, ukuran, hover, stagger detail |
| 11 | Dokumentasi Footer | Shape sizes tidak tercatat | Tambah ukuran + rotasi duration tiap shape |
