# E-Commerce Platform - Technical Documentation

## Project Overview

A modern e-commerce web application built with Next.js 16, React 19, and TypeScript. Features product browsing, advanced filtering, and shopping cart functionality with external API integration.

## Key Features

### Product Catalog
- 100+ products from external API (dummyjson.com)
- Responsive grid layout
- Product information: name, price, category, stock status, ratings
- Dynamic stock indicators (In Stock / Low Stock / Out of Stock)
- Add to Cart functionality with inventory validation

### Search & Filtering
- Real-time product search with 500ms debounce
- Dynamic category filtering
- Price range slider
- Sort by price (ascending/descending)
- Clear all filters button
- Combined filter support

### Shopping Cart
- Add/remove items
- Quantity adjustment controls
- Stock limit enforcement
- Real-time price calculations
- Persistent storage (localStorage)
- Cart count badge in navigation
- Empty state handling

### User Interface
- Modern, clean design
- Theme toggle (dark/light)
- Fully responsive
- Loading states
- Smooth transitions

## Technical Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **API**: DummyJSON (external)
- **State**: React Hooks + localStorage
- **Icons**: Lucide React

## Performance Features

- Debounced search input
- Server-side filtering/sorting
- Efficient state management
- Optimized re-renders

## Installation & Usage

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
pnpm start
```

## Project Structure

```
app/
  ├── page.tsx                # Homepage
  ├── products/page.tsx       # Product listing
  ├── cart/page.tsx          # Shopping cart
  └── api/products/route.ts  # API endpoint
components/
  ├── navbar.tsx             # Navigation bar
  ├── product-card.tsx       # Product component
  └── ui/                    # UI components
```

## Implementation Highlights

✅ 100+ products displayed  
✅ Debounced search  
✅ Category filtering  
✅ Price sorting  
✅ Stock validation  
✅ Cart persistence  
✅ Responsive design  
✅ Clean code architecture  

---

Developed using modern React patterns and best practices.
