# Mini E-Commerce

A modern, responsive e-commerce dashboard built with React, TypeScript, and Tailwind CSS. Browse products, manage your cart, and enjoy a seamless shopping experience with dark/light mode support.

## ✨ Features

### Product Management
- **Product Listing**: Browse products in a responsive grid layout
- **Product Details**: View detailed product information with images, descriptions, and ratings
- **Search & Filter**: Search products by title and filter by category
- **Sorting**: Sort products by price (ascending/descending)

### Shopping Cart
- **Add to Cart**: Add products to cart from product detail pages
- **Cart Management**: View, update quantities, and remove items from cart
- **Persistent Storage**: Cart data persists across browser sessions using localStorage
- **Cart Sidebar**: Slide-out cart view with complete item management

### User Experience
- **Dark/Light Mode**: Toggle between themes with preference persistence
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Loading States**: Beautiful skeleton loaders while fetching data
- **Error Handling**: Graceful error handling with retry functionality
- **Smooth Animations**: CSS animations and transitions for enhanced UX

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript with vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui components
- **State Management**: React Context API with custom hooks : small state managment
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)

## 📡 API Integration

This project integrates with the [Fake Store API](https://fakestoreapi.com/) for product data:

### Products
- `GET /products` - Fetch all products
- `GET /products/{id}` - Fetch single product

### Data Structure
```json
{
  "id": 1,
  "title": "Product Title",
  "price": 109.95,
  "description": "Product description...",
  "category": "electronics",
  "image": "https://example.com/image.jpg"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── Navigation.tsx   # Main navigation bar
│   ├── ProductCard.tsx  # Product display card
│   ├── SearchFilters.tsx # Search and filter controls
│   ├── CartSidebar.tsx  # Shopping cart sidebar
│   └── Footer.tsx       # Site footer
├── hooks/               # Custom React hooks
│   ├── useCart.ts       # Cart state management
│   └── useTheme.ts      # Theme management
├── lib/                 # Utility functions
│   ├── api.ts           # API client functions
│   └── utils.ts         # Helper utilities
├── pages/               # Page components
│   ├── ProductList.tsx  # Product listing page
│   ├── ProductDetail.tsx # Product detail page
│   └── NotFound.tsx     # 404 error page
├── App.tsx              # Main app component
├── main.tsx             # App entry point
└── index.css            # Global styles and design tokens
```


## 🔧 Key Features Implementation

### Theme Management
- Custom `useTheme` hook for theme state management
- Automatic system preference detection
- Theme persistence in localStorage
- Smooth theme transitions

### Cart Management
- Custom `useCart` hook with Context API
- localStorage persistence
- Optimistic UI updates
- Cart item quantity management

### Data Fetching
- TanStack Query for efficient data fetching
- Loading states and error handling
- Automatic retries and caching
- Optimistic updates

## 📱 Responsive Design

The application is built with a mobile-first approach:
- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Enhanced layout for tablets (768px+)
- **Desktop**: Full-featured desktop experience (1024px+)

## 🌐 Deployment

### Deploy with Lovable
[Vercel](https://lovable.dev/projects/8076f5ee-aaa2-4f1a-8726-1273aa14ae6e).

### Manual Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting provider
3. Configure routing for single-page application

## 👨‍💻 Developer

**Designed and Developed by [Gajendra Nagar](https://www.linkedin.com/in/gajendra-kumar-nagar/)**

