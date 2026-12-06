# GrtBlog Official Extensions

Official first-party extension repository (`grtblog/*`) for **GrtBlog v2**.

All extensions are built as zero-dependency, self-contained ESM bundles using `@grtblog/extension-sdk` and share GrtBlog's editorial design language (`ink` / `jade` palette, `3px` radius, hairline borders, and full light/dark theme & `prefers-reduced-motion` support).

## Included Extensions

### Block Components (`kind: "block"`)

| ID | Name | Description |
| --- | --- | --- |
| `grtblog/video` | 视频卡片 | Click-to-load embed for Bilibili, YouTube, Vimeo, and native video files (privacy-first, zero eager iframes) |
| `grtblog/github-repo` | GitHub 仓库卡片 | Displays repo summary, language, stars, forks, and last update with graceful offline fallback |
| `grtblog/music` | 音乐播放器 | Minimal single-track player with cover art, seek bar, synced LRC lyrics, and single-active playback |
| `grtblog/compare` | 图片对比 | Draggable & keyboard-accessible before/after image comparison slider |
| `grtblog/countdown` | 倒计时 / 纪念日 | Counts down to a future date or counts up since a past milestone |
| `grtblog/media-card` | 书影音卡片 | Editorial book / movie / album / game card with rating stars, status badge, and short review |
| `grtblog/chart` | 轻量图表 | Zero-dependency interactive SVG bar, line, and donut charts from simple CSV or JSON |
| `grtblog/quiz` | 闪卡 / 小测验 | Multiple-choice quizzes with explanations and flip-card decks |
| `grtblog/location` | 地点卡片 | Place card with coordinates, editorial contour motif, and quick links to Amap / Apple / Google Maps |

### Page Effects (`kind: "page-effect"`)

| ID | Name | Description |
| --- | --- | --- |
| `grtblog/vertical-text` | 竖排古文模式 | Traditional right-to-left vertical typesetting with horizontal wheel scrolling |
| `grtblog/drop-cap` | 首字下沉 | Editorial serif drop cap on the opening paragraph (`classic`, `jade`, `boxed`) |
| `grtblog/letter` | 信笺纸张风格 | Warm stationery paper surface (`ruled`, `grid`, `plain`) with optional corner seal |
| `grtblog/reveal` | 段落渐显 | Progressive scroll reveal for below-the-fold blocks; never hides content when reduced motion is enabled |

### Site Effects (`kind: "site-effect"`)

| ID | Name | Description |
| --- | --- | --- |
| `grtblog/festive` | 节日氛围套件 | Restrained seasonal overlays (`snow`, `lantern`, `moon`), auto-pausing in background tabs |
| `grtblog/mourning` | 悼念素色模式 | Pure-CSS site-wide or header-only grayscale filter with instant cleanup |

## Development

```bash
pnpm install
pnpm typecheck
pnpm build
pnpm validate

# Start local dev server for GrtBlog Admin → 扩展开发
pnpm dev
```

Built artifacts under `packages/*/dist/` and `packages/*/manifest.lock.json` are committed directly so GrtBlog can fetch, verify SHA-256 hashes, and install extensions straight from Git.

## License

[MIT](./LICENSE)
