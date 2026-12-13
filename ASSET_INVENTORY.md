# ASSET_INVENTORY.md — Balangir District Wushu Association Website

All visual assets are organised under `client/public/assets/images/` by functional category. No stock or AI-generated images are misrepresented as genuine BDWA association photographs.

## 1. Asset Directory Structure

```text
client/public/assets/images/
├── logo/
├── association/
├── wushu/
├── athletes/
├── dojos/
├── achievements/
├── events/
├── gallery/
├── members/
└── sponsors/
```

## 2. Inventory Table

| Filename                       | Path                                                      | Source                                                                            | Category       | Intended Section(s)                                | Status             | Authenticity                                       |
| ------------------------------ | --------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------- | -------------------------------------------------- | ------------------ | -------------------------------------------------- |
| `bdwa-logo.png`                | `/assets/images/logo/bdwa-logo.png`                       | Stitch Export (`whatsapp_image_2026_12_07_at_10_25_00_am_d78038.jpg/screen.jpeg`) | `logo`         | Navbar, Footer, Metadata icon, Fallback avatars    | Organised & Active | Original BDWA Emblem                               |
| `bdwa-association-banner.webp` | `/assets/images/association/bdwa-association-banner.webp` | Existing Repo / Stitch `about_us`                                                 | `association`  | About Us, Central Training Hall Dojo, Testimonials | Organised & Active | Original Association Photo                         |
| `wao-meeting-banner.jpg`       | `/assets/images/association/wao-meeting-banner.jpg`       | Existing Repo / Stitch `recognitions`                                             | `association`  | Recognitions & Affiliations Banner                 | Organised & Active | Original Association Banner                        |
| `hero-athlete.png`             | `/assets/images/wushu/hero-athlete.png`                   | Stitch Export (`group_33_06669e.png/screen.png`)                                  | `wushu`        | Home Hero Section                                  | Organised & Active | Stitch Design Asset (stylised athlete cutout)      |
| `taolu-showcase.jpg`           | `/assets/images/wushu/taolu-showcase.jpg`                 | Existing Repo / Stitch `about_us`, `gallery`, `news`                              | `wushu`        | About Wushu (Taolu), News, Events, Gallery         | Organised & Active | Retrieved / Stitch Design Asset                    |
| `sanda-showcase.jpg`           | `/assets/images/wushu/sanda-showcase.jpg`                 | Existing Repo / Stitch `about_us`, `events`, `gallery`                            | `wushu`        | About Wushu (Sanda), Events, Gallery               | Organised & Active | Retrieved / Stitch Design Asset                    |
| `sanda-bout.jpg`               | `/assets/images/wushu/sanda-bout.jpg`                     | Existing Repo / Stitch `news`, `events`, `dojos`                                  | `wushu`        | Sanda Combat Unit, News, Events, Gallery           | Organised & Active | Retrieved / Stitch Design Asset                    |
| `wushu-journey.jpg`            | `/assets/images/wushu/wushu-journey.jpg`                  | Existing Repo / Stitch `news`, `gallery`                                          | `wushu`        | Youth Training, Weaponry Seminar, Gallery          | Organised & Active | Retrieved / Stitch Design Asset                    |
| `bdwa-outdoor-training.webp`   | `/assets/images/dojos/bdwa-outdoor-training.webp`         | Existing Repo / Stitch `about_us`, `dojos`                                        | `dojos`        | About Us, Dojos Directory & Dojo Gallery           | Organised & Active | Original Association Training Photo                |
| `award-ceremony-1.jpg`         | `/assets/images/achievements/award-ceremony-1.jpg`        | Existing Repo / Stitch `achievements`, `news`, `gallery`                          | `achievements` | Achievements, News, Gallery, Home Previews         | Organised & Active | Retrieved / Stitch Design Asset                    |
| `award-ceremony-2.jpg`         | `/assets/images/achievements/award-ceremony-2.jpg`        | Existing Repo / Stitch `achievements`, `events`                                   | `achievements` | Achievements, Events, Home Previews                | Organised & Active | Retrieved / Stitch Design Asset                    |
| `sponsor-wao.png`              | `/assets/images/sponsors/sponsor-wao.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Wushu Association of Odisha)        |
| `sponsor-osys.png`             | `/assets/images/sponsors/sponsor-osys.png`                | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Odisha Sports & Youth Services)     |
| `sponsor-wai.png`              | `/assets/images/sponsors/sponsor-wai.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Wushu Association of India)         |
| `sponsor-iwuf.png`             | `/assets/images/sponsors/sponsor-iwuf.png`                | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (International Wushu Federation)     |
| `sponsor-wfa.png`              | `/assets/images/sponsors/sponsor-wfa.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Wushu Federation of Asia)           |
| `sponsor-myas.png`             | `/assets/images/sponsors/sponsor-myas.png`                | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Ministry of Youth Affairs & Sports) |
| `sponsor-sai.png`              | `/assets/images/sponsors/sponsor-sai.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Sports Authority of India)          |
| `sponsor-khelo-india.png`      | `/assets/images/sponsors/sponsor-khelo-india.png`         | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Khelo India)                        |
| `sponsor-ioa.png`              | `/assets/images/sponsors/sponsor-ioa.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (Indian Olympic Association)         |
| `sponsor-ioc.png`              | `/assets/images/sponsors/sponsor-ioc.png`                 | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (International Olympic Committee)    |
| `sponsor-world-games.png`      | `/assets/images/sponsors/sponsor-world-games.png`         | Existing Repo / Stitch                                                            | `sponsors`     | Recognitions & Home Sponsors Strip                 | Organised & Active | Official Logo (The World Games)                    |

## 3. Missing / Pending Assets (To Be Provided by BDWA)

- `athletes/`: Individual verified Balangir athlete portraits and competition podium photos are pending BDWA confirmation. Currently uses `achievements/` and `wushu/` visual placeholders labelled `[Sample Placeholder]`.
- `members/`: Verified individual portrait photographs for office bearers and executive committee members (including General Secretary Yudhisthir Gurhandi) are pending BDWA submission. Currently uses `/assets/images/association/bdwa-association-banner.webp` or `/assets/images/logo/bdwa-logo.png`.
- `events/` & `gallery/`: Dedicated event posters and album photos beyond the core Stitch/existing images reuse the verified `wushu/` and `achievements/` images without duplicating files on disk.
- `brochure/`: Official BDWA Association Brochure PDF link (`Brochure file link` in Data Fields Section A/B) is pending BDWA upload; currently labelled as pending official PDF.
- **Stitch MCP Status:** Live Google Stitch MCP tools were not configured in this session; all design specifications and image assets were verified directly from the user-supplied Stitch project export (`stitch_balangir_wushu_association_portal (6).zip`) and existing workspace assets.
