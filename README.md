# Gods Own Travel Company

A premium, modern, and visually immersive travel website built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Premium Design**: Clean, minimal UI with travel-themed elements
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion powered scroll animations and micro-interactions
- **Interactive Components**:
  - Ticket booking animation with perforated edges
  - Floating WhatsApp button
  - Animated compass
  - Route lines that draw on scroll
  - Loading screen with plane animation
- **Dark/Light Mode**: Toggle between themes
- **Booking System**: Email and WhatsApp integration
- **SEO Optimized**: Meta tags and semantic HTML

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Radix UI

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Deployment

Ready for deployment on Vercel or Netlify:

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

## Project Structure

```
gods-own-travel/
├── app/                    # Next.js app directory
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── animations/         # Animation components
│   │   ├── scroll-reveal.tsx
│   │   ├── ticket-animation.tsx
│   │   ├── compass.tsx
│   │   ├── loading-plane.tsx
│   │   └── route-lines.tsx
│   ├── sections/           # Page sections
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── destinations.tsx
│   │   ├── booking.tsx
│   │   ├── testimonials.tsx
│   │   ├── about.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── badge.tsx
│   ├── loading-screen.tsx
│   └── floating-whatsapp.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── styles/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

- **Colors**: Edit `tailwind.config.ts` to change the color palette
- **Content**: Update text in each section component
- **Images**: Replace Unsplash URLs with your own images
- **Contact Info**: Update phone numbers and emails in components

## License

MIT License - feel free to use for personal or commercial projects.

---

Built with love by Gods Own Travel Company
