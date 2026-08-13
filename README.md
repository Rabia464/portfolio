# Premium Portfolio

A world-class personal portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.

Inspired by Linear, Vercel, Apple, and Awwwards-winning sites — clean, fast, premium, and fully data-driven.

## Features

- **20+ sections** — Hero, About, Experience, Projects, Research, Skills, and more
- **Data-driven** — Edit content in `src/data/` files, not components
- **Premium animations** — Framer Motion scroll reveals, magnetic buttons, typing effects
- **Dark / Light / Reading modes** — CSS variable design system
- **Command palette** — Global search with `⌘K`
- **Project filtering & search** — Filter by tech stack, search by keyword
- **Blog with Markdown** — Full blog support with RSS feed
- **SEO optimized** — Open Graph, Twitter cards, structured data, sitemap
- **GitHub integration** — Live repository feed via API
- **Accessible & responsive** — Mobile-first, reduced motion support

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui
- Lucide Icons
- cmdk (Command Palette)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
cp .env.example .env.local
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Customization

All content lives in `src/data/`. Edit these files to personalize your portfolio:

| File | Content |
|------|---------|
| `profile.ts` | Name, title, bio, avatar, email |
| `projects.ts` | Project cards with images, tags, links |
| `experience.ts` | Work history |
| `skills.ts` | Skill categories and proficiency levels |
| `education.ts` | Degrees and institutions |
| `socials.ts` | Social media links |
| `blog.ts` | Blog post metadata |
| `research.ts` | Research areas |
| `publications.ts` | Academic papers |
| `achievements.ts` | Awards and recognition |
| `certificates.ts` | Professional credentials |
| `hackathons.ts` | Hackathon projects |
| `leadership.ts` | Leadership roles |
| `testimonials.ts` | Client/colleague quotes |
| `timeline.ts` | Career timeline events |
| `openSource.ts` | OSS contributions |
| `techStack.ts` | Technology badges |

Blog post content is in `content/blog/*.md`.

## Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GITHUB_USERNAME=yourusername
GITHUB_TOKEN=              # Optional, for higher API rate limits
NEXT_PUBLIC_GA_ID=         # Optional, Google Analytics
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` / `Ctrl+K` | Open command palette |
| `⌘D` / `Ctrl+D` | Toggle theme |
| `⌘R` / `Ctrl+R` | Toggle reading mode |

## Project Structure

```
src/
├── app/              # Next.js App Router pages & API routes
├── components/
│   ├── ui/           # shadcn/ui primitives
│   ├── sections/     # Page sections (Hero, About, etc.)
│   ├── layout/       # Header, CommandPalette, ThemeSwitcher
│   ├── effects/      # Background, cursor, scroll progress
│   └── shared/       # Reusable components
├── data/             # All portfolio content (edit here!)
├── hooks/            # Custom React hooks
├── lib/              # Utilities, markdown, GitHub, RSS
├── providers/        # Theme & app shell providers
└── types/            # TypeScript interfaces
content/
└── blog/             # Markdown blog posts
public/               # Static assets (resume.pdf, og-image.png)
```

## Deployment

Deploy to [Vercel](https://vercel.com) with one click:

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

## License

MIT
