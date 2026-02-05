# Project Structure

```
gzbwww-site/
├── app/                    # Next.js App Router pages
│   ├── blog/              # Blog section
│   │   ├── [slug]/        # Dynamic blog post pages
│   │   └── page.tsx       # Blog listing page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio showcase
│   ├── setup/             # PC Setup page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   └── not-found.tsx      # 404 page
├── components/            # Reusable React components
│   ├── Button.tsx         # Button component with variants
│   ├── Card.tsx           # Card component with hover effects
│   ├── Footer.tsx         # Footer component
│   ├── Navbar.tsx         # Navigation bar
│   └── RainBackground.tsx # Canvas-based rain animation
├── content/               # Content files (MDX blog posts)
│   └── blog/
├── mdx-components.tsx     # MDX component styling
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # TailwindCSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Design System

### Colors
- **Background**: `#0b0b0d` (primary), `#111111` (secondary)
- **Accent**: `#a855f7` (purple)
- **Text**: White (primary), `#a0a0a0` (secondary), `#6b6b6b` (muted)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large sizes with accent color highlights
- **Body**: Clean, readable with muted gray

### Animations
- Framer Motion for UI animations
- Canvas-based rain/droplet background
- Hover effects with subtle glow and lift
- Smooth transitions throughout

## Features

- ✅ Dark, minimal design
- ✅ Responsive layout
- ✅ Smooth animations
- ✅ SEO-ready metadata
- ✅ MDX blog support
- ✅ Reusable components
- ✅ Performance-optimized
