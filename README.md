# Market Research UI - Modern E-commerce Navigation

Ek professional aur responsive navigation system banaya gaya hai jo modern e-commerce websites mein dekhne ko milta hai. Yeh project market research portal ke liye design kiya gaya tha jaha categories, search, aur menu navigation hai.

## 🎯 Project Features

### Navbar (Top Navigation)
- **Fixed Navigation Bar** - Scroll karte hue top par fix rahta hai
- **Dynamic Height Animation** - Scroll down karne par navbar ka height reduce hota hai aur logo size chhota hojata hai
- **Logo Scaling** - Logo automatically resize hota hai scroll position ke hisaab se
- **Search Functionality** - Desktop par top mein search bar, mobile par toggle icon se search bar show/hide hota hai

### Mobile Menu
- **Hamburger Button** - 3 horizontal lines jo click par X shape mein transform hote hain
- **Smooth Animation** - Lines rotate aur fade smoothly with `duration-300` transition
- **Mobile Menu Overlay** - Full page cover karte hai navbar ke neeche se
- **Body Scroll Lock** - Menu open hone par page scroll disable ho jata hai

### Desktop Navigation
- **Multi-level Categories** - Consumer Goods, Food & Beverages, Heavy Industry, Life Sciences etc.
- **Popover Dropdowns** - Hover karne par detailed category information dikhta hai
- **Responsive Grid Layout** - Desktop par 3 columns, mobile par 2 columns with wrap
- **Fixed Position Categories Bar** - Menu open hone par categories bar bhi visible ho jata hai

### Search Bar
- **Mobile Search Icon** - Small screens par search icon, click se search input show hota hai
- **Scroll Aware** - Search bar ka position navbar height ke hisaab se adjust hota hai
- **Auto Focus** - Search input open hote hi focused rehta hai typing ke liye

## 📚 Key Learning Points

### 1. **React Hooks Mastery**
   - `useState` for managing multiple states (scroll, menu, search)
   - `useEffect` for scroll event listeners aur cleanup
   - Conditional rendering based on state

### 2. **Tailwind CSS Advanced**
   - Responsive classes (`min-[1001px]:`, `md:`, breakpoints)
   - Conditional styling with template literals
   - Transition aur animation classes
   - Dynamic top positioning with inline styles

### 3. **Fixed Positioning Techniques**
   - `fixed` positioning ke saath proper z-index management
   - Dynamic top values using inline styles
   - Height calculations using `calc()`
   - Overlap aur stacking context handling

### 4. **Mobile-First Design**
   - Small screens ke liye first design karna phir breakpoints add karna
   - Touch-friendly button sizes
   - Menu overlay strategy for mobile

### 5. **Smooth Animations**
   - CSS transitions for rotation (`rotate-45`, `-rotate-45`)
   - Opacity aur scale transformations
   - Transform origin for rotation pivots
   - Translate for positioning without layout shift

### 6. **Event Handling**
   - Click events ke liye toggle functionality
   - Scroll event listeners with proper cleanup
   - Stop propagation for nested clicks
   - Auto-focus for input elements

### 7. **Layout Techniques**
   - Flexbox for alignment aur spacing
   - CSS Grid for multi-column layouts
   - Gap utilities for consistent spacing
   - Shrink/grow properties for responsive sizing

### 8. **Component Structure**
   - Reusable component architecture
   - Props passing for customization
   - Proper state management
   - Clean separation of concerns

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Project ko [http://localhost:3000](http://localhost:3000) par kholo.

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx (Main navigation component)
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   └── ui/ (Reusable UI components)
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
└── images/
```

## 💡 Key Components Breakdown

### Navbar.tsx
- Fixed positioning ke saath scroll handling
- Menu toggle functionality
- Search bar toggle logic
- Categories display with smooth transitions

### Footer.tsx
- 3 column layout jo mobile par 2 columns mein wrap hote hain
- Responsive grid system
- Social media icons with hover effects

## 🎨 Design Highlights

- **Color Scheme**: Blue (#0076e4) primary, Dark gray (#334252) secondary
- **Typography**: Responsive text sizes
- **Spacing**: Consistent gap utilities
- **Transitions**: Smooth 300ms animations
- **Z-index Management**: Proper layering for overlays

## 🔧 Technologies Used

- **Next.js 14** - React framework
- **Tailwind CSS** - Utility-first CSS
- **React Icons** - Icon library
- **TypeScript** - Type safety

---

**Made with dedication aur passion for modern web design! 🎉**

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
