# Product Listing & Discovery

A responsive product catalog built for a Frontend Engineer take-home
assignment. It uses the DummyJSON Products API and includes product
listing, category filtering, pagination, keyword search, and product
details.

The detailed assignment requirements and progress checklist are in
[`docs/tasks.md`](docs/tasks.md).

## Assignment requirements

The application is intended to:

- Fetch and display products with their image, title, category, price,
  discount, and rating.
- Let users filter products by category and move between result pages.
- Support keyword search and show matching products.
- Provide a product detail view with its images, description, price,
  rating, brand, and stock information.
- Present responsive loading and error feedback.

## Implemented features

- Responsive product grid, category filter, and pagination.
- Category selection uses a dropdown because the API returns many categories;
  showing every category as a pill would overcrowd the filter area.
- Product cards with image, category, rating, and discounted/original
  prices.
- Search modal that opens from the header search control. Pressing Enter
  navigates to `/products?search=...`.
- Search results page with a result count and an empty-results message.
- Product detail route at `/products/[id]`, with an image gallery,
  pricing, rating, stock information, and product description.
- Loading skeletons for the catalog and product detail pages.
- Mobile navigation and accessible controls for the main interactions.
- The root URL `/` redirects to `/products`.

## Live deployment

The application is deployed at
[https://alterolabs-fe-test.vercel.app](https://alterolabs-fe-test.vercel.app).

## Tech stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- DummyJSON Products API
- Font Awesome icons

## Getting started

Requirements: Node.js and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example`, then adjust the API URL if
   needed:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   On macOS/Linux, use `cp .env.example .env.local`.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DUMMYJSON_BASE_URL` | Yes | Server-side base URL for the DummyJSON API. Set to `https://dummyjson.com` in `.env.example`. |

Keep this variable server-side; do not rename it with the `NEXT_PUBLIC_`
prefix or commit `.env.local`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |

There is no dedicated automated test script configured yet. See
[`docs/tasks.md`](docs/tasks.md) for the manual verification checklist.

## Project structure

```text
src/
├── app/
│   ├── api/products/        # Same-origin API endpoint
│   ├── products/
│   │   ├── [id]/            # Product detail route, loading, and not-found UI
│   │   └── page.tsx         # Product listing and search results
│   ├── layout.tsx           # Root layout and shared header
│   ├── loading.tsx          # Catalog loading UI
│   ├── error.tsx
│   └── not-found.tsx
├── components/
│   ├── layout/site-header/  # Header, navigation, search, mobile menu
│   ├── products/            # Product cards, filters, gallery, detail UI
│   └── ui/                  # Shared UI primitives
├── lib/
│   ├── api/                 # API client and endpoint functions
│   └── utils/               # Pricing and query utilities
├── styles/globals.css       # Global styles and theme tokens
└── types/product.ts         # Product API types
```

## Data flow and technical decisions

- API calls are centralized in `src/lib/api/`. The API helper reads
  `DUMMYJSON_BASE_URL`, handles HTTP/network/JSON errors, and uses
  `cache: "no-store"` so product data is requested fresh.
- Product listing and detail data are fetched in Server Components.
  Search, category, and pagination state are represented in URL parameters;
  only temporary input drafts and UI interaction state stay in React state.
  No global state library is used.
- Search is submitted from the modal. Search, category, and page parameters
  survive refresh and browser back/forward navigation. Applying a category
  clears search, and submitting a search clears category; both reset the page
  to 1. Submitting the current query again does not trigger another navigation,
  and search results include a clear action.
- The `/api/products` route remains available as a same-origin endpoint, but
  the listing UI fetches through the Server Component data layer.
- DummyJSON's `price` is treated as the original price. The displayed
  sale price is calculated from `discountPercentage`.

## Known limitations

- API failure and retry behavior still needs a manual test; see
  [`docs/tasks.md`](docs/tasks.md).
- The Add to Cart control is presentational; cart behavior is not
  implemented.
- Runtime validation checks required product fields, list metadata, and
  category slugs/names; optional product fields and category URLs are not
  fully validated.
- Repository submission and the final deployed smoke test are tracked in
  [`docs/tasks.md`](docs/tasks.md).
