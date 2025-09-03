# BlogCraft - Modern Blogging Platform

A beautiful, responsive blogging website built with React, TypeScript, and Tailwind CSS. Features a clean, modern design with dark mode support, search functionality, and smooth animations.

![BlogCraft Homepage](src/assets/hero-blog.jpg)

## 🚀 Features

### Core Features
- **Modern Design**: Clean, professional layout with gradient themes and beautiful typography
- **Responsive Layout**: Fully responsive design that works perfectly on all devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Search & Filtering**: Search articles by title, content, or tags with category filtering
- **SEO Optimized**: Semantic HTML, meta tags, and proper heading structure

### Pages
- **Home**: Hero section, featured articles, category showcase, and newsletter signup
- **Blog**: Article listing with search, filters, and pagination
- **Post**: Individual article pages with navigation, related posts, and author info
- **About**: Team information, mission, values, and company timeline
- **Contact**: Contact form with validation, team info, and social links
- **404**: Custom styled error page with navigation options

### Components
- **Header**: Sticky navigation with search, theme toggle, and mobile menu
- **Footer**: Multi-column layout with links, newsletter, and social media
- **BlogCard**: Reusable article preview cards with hover effects
- **Responsive Design**: Mobile-first approach with smooth animations

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **React Router**: Client-side routing with proper navigation
- **Tailwind CSS**: Utility-first styling with custom design system
- **Custom Design System**: Consistent colors, fonts, and spacing tokens
- **Animation System**: Smooth transitions and scroll-based animations
- **Performance**: Optimized images, lazy loading, and efficient rendering

## 🎨 Design System

### Typography
- **Headings**: Playfair Display (elegant serif font)
- **Body Text**: Inter (modern sans-serif font)

### Color Palette
- **Primary**: Purple gradient theme (#7C3AED to #3B82F6)
- **Secondary**: Subtle grays for backgrounds and muted content
- **Accent**: Complementary blue for highlights and CTAs
- **Status**: Success, error, and warning colors for feedback

### Animations
- **Fade In**: Smooth entrance animations for content
- **Hover Effects**: Interactive feedback for cards and buttons
- **Scroll Animations**: Progressive reveal as users scroll
- **Gradient Animations**: Subtle color transitions and effects

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Static type checking for better development experience
- **Vite**: Fast build tool with hot module replacement
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **React Router**: Declarative routing for single-page application
- **Lucide React**: Beautiful, customizable icons
- **Next Themes**: Theme switching with system preference support

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Site footer
│   └── BlogCard.tsx     # Article preview cards
├── data/                # Mock data and types
│   └── posts.ts         # Blog post data and interfaces
├── pages/               # Page components
│   ├── Index.tsx        # Homepage
│   ├── Blog.tsx         # Article listing
│   ├── Post.tsx         # Individual article
│   ├── About.tsx        # About page
│   ├── Contact.tsx      # Contact form
│   └── NotFound.tsx     # 404 error page
├── assets/              # Images and static files
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── styles/              # Global styles and design system
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blogcraft
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:8080
   ```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 📝 Content Management

### Adding New Articles

Edit `src/data/posts.ts` to add new blog posts:

```typescript
{
  id: "unique-id",
  slug: "url-friendly-slug",
  title: "Article Title",
  excerpt: "Brief description...",
  content: "Full HTML content...",
  author: {
    name: "Author Name",
    avatar: "avatar-url",
    bio: "Author bio..."
  },
  publishedAt: "2024-01-15",
  readTime: 8,
  category: "Technology",
  tags: ["React", "TypeScript"],
  coverImage: "cover-image-url",
  featured: true
}
```

### Customizing Design

The design system is defined in:
- `src/index.css` - CSS custom properties and component styles
- `tailwind.config.ts` - Tailwind configuration with custom colors and animations

## 🌐 Deployment

### Lovable Platform
This project is optimized for deployment on Lovable:
1. Click "Publish" in the Lovable editor
2. Your site will be live at `yoursite.lovable.app`

### Other Platforms
The built static files can be deployed to:
- Vercel
- Netlify  
- GitHub Pages
- Any static hosting service

## 🔧 Customization

### Theme Colors
Modify CSS variables in `src/index.css`:
```css
:root {
  --primary: 250 84% 54%;     /* Purple */
  --secondary: 210 40% 96%;   /* Light gray */
  --accent: 205 84% 54%;      /* Blue */
}
```

### Typography
Change fonts in `index.html` and `tailwind.config.ts`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet">
```

### Layout
Adjust spacing, borders, and effects in the Tailwind configuration.

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile Safari and Chrome
- Responsive design for tablets and mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework  
- [Lucide Icons](https://lucide.dev/) for the icon set
- [Google Fonts](https://fonts.google.com/) for typography
- [Unsplash](https://unsplash.com/) for stock photography

---

**BlogCraft** - Crafting exceptional digital experiences through beautiful, functional design. 

Built with ❤️ using modern web technologies.