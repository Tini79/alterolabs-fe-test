# Frontend Take-Home Assignment — Development Tasks

## Overall Progress

**99% Completed**

`██████████` 99%

> Progress is calculated from completed checkboxes `[x]` divided by all checkboxes `[x] + [ ]`. Update the progress percentages whenever task statuses change.

---

## Project Overview

Build a responsive **Product Listing & Discovery Application** using Next.js 16, TypeScript, and Tailwind CSS. The application consumes the DummyJSON REST API and supports product listing, pagination, category filtering, and keyword search. Product details are an additional recommended feature.

The implementation will be developed in this order:

1. API integration and data validation
2. Project architecture and state-management decisions
3. Reusable UI components
4. Shared layout
5. Pages and feature composition
6. Testing, documentation, and deployment

> **Development principle:** Complete and verify the data layer before building the final UI. Use the supplied wireframe/design reference when it becomes available; it is a guide rather than a pixel-perfect requirement.

---

## 1. Project Setup

**Progress: 100%**

`██████████` 100%

- [x] Create a new Next.js 16 project from scratch.
- [x] Select the App Router.
- [x] Use TypeScript.
- [x] Configure Tailwind CSS.
- [x] Use npm as the package manager.
- [x] Configure the `@/*` import alias to point to `src/*`.
- [x] Keep application code inside `src/`; keep configuration files and `public/` at the project root.
- [x] Confirm the project runs locally and the production build succeeds.
- [x] Add and verify the required environment variable for the API base URL.

**Environment variable**

```env
DUMMYJSON_BASE_URL=https://dummyjson.com
```

Do not expose this variable with the `NEXT_PUBLIC_` prefix because it is only needed by server-side data-fetching code.

---

## 2. API Integration — Complete Before UI Development

**Progress: 100%**

`██████████` 100%

### 2.1 Define API contracts and TypeScript types

**Progress: 100%**

`██████████` 100%

- [x] Review the DummyJSON product API response structures.
- [x] Create TypeScript types/interfaces for:
  - [x] `Product`
  - [x] `ProductsResponse` (`products`, `total`, `skip`, `limit`)
  - [x] `ProductCategory` (use the actual category response shape)
  - [x] API error representation, if needed.
- [x] Include fields required by the assignment:
  - [x] Product ID, title, description, category, price
  - [x] Thumbnail and images
  - [x] Discount percentage and rating
  - [x] Brand and stock for the detail page
- [x] Keep optional API fields optional in the types where the API may omit them.

### 2.2 Create the API service layer

**Progress: 100%**

`██████████` 100%

Create a central API module rather than calling `fetch` directly from UI components.

- [x] Create a shared API base URL configuration.
- [x] Create a reusable request helper.
- [x] Handle non-successful HTTP responses.
- [x] Handle network errors and unexpected response data.
- [x] Keep API functions independent from presentation components.
- [x] Use native `fetch` and Next.js-supported caching/revalidation options deliberately; document `cache: "no-store"` in the README.
- [x] Avoid adding an API route/proxy layer unless a concrete requirement makes it necessary.

### 2.3 Implement endpoint functions

**Progress: 100%**

`██████████` 100%

- [x] `getProducts({ limit, skip })`
  - Endpoint: `GET /products`
  - Return products and pagination metadata.
- [x] `getProductCategories()`
  - Endpoint: `GET /products/categories`
  - Return the available categories.
- [x] `getProductsByCategory({ category, limit, skip })`
  - Endpoint: `GET /products/category/{category}`
  - Support pagination parameters.
- [x] `searchProducts({ query, limit, skip })`
  - Endpoint: `GET /products/search?q={query}`
  - Support pagination parameters.
- [x] `getProductById(id)`
  - Endpoint: `GET /products/{id}`
  - This function supports the recommended product-detail feature.

### 2.4 Verify API behavior independently

**Progress: 100%**

`██████████` 100%

Before building the UI, test the API functions with representative inputs.

- [x] Verify the default product listing.
- [x] Verify the category list and the category response shape.
- [x] Verify filtering by a valid category.
- [x] Verify search with a matching keyword.
- [x] Verify search with a keyword that returns no products.
- [x] Verify `limit` and `skip` produce the expected result range.
- [x] Verify `total`, `limit`, and `skip` are mapped correctly.
- [x] Verify product detail with a valid ID.
- [x] Verify an invalid product ID is handled without crashing.
- [x] Verify failed requests and network errors produce useful errors.
- [x] Confirm changing category/search does not accidentally reuse results from a previous query.

**API integration is considered complete when:** every required endpoint has a typed service function and the functions have been verified independently of the UI.

---

## 3. Project Architecture & State Management

**Progress: 100%**

`██████████` 100%

### 3.1 Recommended state-management approach

**Progress: 100%**

`██████████` 100%

**Initial decision: Do not add Zustand or Redux for this assignment.**

Use the URL as the source of truth for shareable listing state:

| State | Source of truth | Reason |
|---|---|---|
| Search query | URL search parameter (`search`) | Shareable and survives refresh |
| Selected category | URL search parameter (`category`) | Shareable and supports browser navigation |
| Current page | URL search parameter (`page`) | Shareable and supports browser navigation |
| Products and categories | Server-fetched API data | Remote data, not client-owned global state |
| Search input draft / mobile menu state | Local React state | Temporary UI interaction |

- [x] Read listing filters and pagination from the page's `searchParams` prop.
- [x] Update URL parameters when a user changes search, category, or page.
- [x] Reset `page` to `1` when a new search query or category is applied.
- [x] Preserve unrelated valid query parameters when updating one filter.
- [x] Validate and normalize query parameter values (for example, invalid page values should fall back to page 1).
- [x] Use React `useState` only for temporary client-side UI state.
- [x] Keep product data out of a global client store unless a real cross-page client-state requirement appears.

**Why not Zustand or Redux?** The assignment does not currently require complex shared client state, mutations, or deeply connected client features. Adding a global store would duplicate state already represented by the URL or fetched by the server. Reconsider a store only if the scope expands and a concrete need appears.

### 3.2 Data-fetching flow

**Progress: 100%**

`██████████` 100%

- [x] Keep data-fetching functions in the API/service layer.
- [x] Fetch listing data in the App Router page (Server Component) using validated search parameters.
- [x] Fetch categories in a server-side boundary and pass the result to the relevant UI component.
- [x] Pass fetched data into Client Components only where interaction requires it.
- [x] Keep Client Components focused on interaction; do not turn the entire page into a Client Component without a reason.
- [x] Use the `loading.tsx`, `error.tsx`, and `not-found.tsx` conventions where appropriate.
- [x] Prevent stale results from appearing when the URL filters change.

### 3.3 Proposed folder structure

**Progress: Reference / Not tracked**

This is a starting structure. Add folders only when they have a clear responsibility.

```text
project-root/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── products/
│   │       └── [id]/
│   │           ├── page.tsx
│   │           ├── loading.tsx
│   │           └── not-found.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── products/
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   ├── products.ts
│   │   │   └── categories.ts
│   │   └── utils/
│   ├── types/
│   │   └── product.ts
│   └── styles/
│       └── globals.css
├── .env.local
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

**Structure notes**

- `app/`: routes, route-level loading/error handling, and page composition.
- `components/ui/`: small reusable UI primitives (for example, button, input, badge, skeleton).
- `components/layout/`: shared application layout components.
- `components/products/`: product-domain components.
- `lib/api/`: API request helper and endpoint functions.
- `lib/utils/`: small shared utilities, such as query parameter parsing.
- `types/`: shared TypeScript contracts.

Keep API modules server-only if they are intended to be called only by Server Components. Do not import server-only modules into Client Components.

---

## 4. Frontend Development

**Progress: 93%**

`█████████░` 93%

### 4.1 Reusable UI components

**Progress: 100%**

`██████████` 100%

- [x] Button
- [x] Search input
- [x] Category item / category selector
- [x] Product card
- [x] Product image
- [x] Price and discount display
- [x] Rating display
- [x] Pagination controls
- [x] Loading skeleton
- [x] Error message / retry action
- [x] Empty state for search results

### 4.2 Shared layout

**Progress: 100%**

`██████████` 100%

- [x] Review the provided wireframe/design reference.
- [x] Define the application's spacing, typography, colors, and responsive breakpoints.
- [x] Build the root layout and global styles.
- [x] Build shared page container and content-width rules.
- [x] Build the header/navigation if required by the reference.
- [x] Ensure the shared layout supports mobile, tablet, and desktop.

### 4.3 Product listing page (`/products`)

**Progress: 100%**

`██████████` 100%

- [x] Compose the page using reusable components.
- [x] Display products in a responsive grid or list.
- [x] Display each product's image, title, category, price, discount percentage (when available), and rating (when available).
- [x] Connect the category selector to the URL and API integration.
- [x] Connect pagination to the URL and API integration.
- [x] Provide an option to view all products.
- [x] Show the current search context on the search results page.

### 4.4 Category filtering

**Progress: 100%**

`██████████` 100%

- [x] Display categories retrieved from the API.
- [x] Allow selecting a category.
- [x] Allow returning to all products.
- [x] Update the listing when the category changes.
- [x] Reset pagination to page 1 when the category changes.
- [x] Ensure category filtering and pagination work together.

### 4.5 Search (optional in the assignment)

**Progress: 100%**

`██████████` 100%

- [x] Add a keyword search input.
- [x] Submit a search query and show matching products.
- [x] Support pagination within search results.
- [x] Reset pagination to page 1 when a new query is submitted.
- [x] Keep search submit-based; debounce is not needed because requests are not sent while typing.
- [x] Avoid sending duplicate requests for an unchanged query.
- [x] Provide a clear/reset search action.

### 4.6 Product detail page (recommended)

**Progress: 100%**

`██████████` 100%

- [x] Create the dynamic route `/products/[id]`.
- [x] Fetch the product using its ID.
- [x] Display product images, title, description, price, rating, brand (when available), and stock information.
- [x] Add navigation from a product card to its detail page.
- [x] Handle invalid IDs and unavailable products gracefully.
- [x] Add a loading state for the detail route.

---

## 5. UI States & Error Handling

**Progress: 100%**

`██████████` 100%

- [x] **Initial state:** show the default product listing on first visit.
- [x] **Loading state:** show a suitable skeleton or loading indicator while data is being fetched.
- [x] **Error state:** show a useful message when an API request fails.
- [x] **Retry behavior:** allow retrying a failed request where appropriate.
- [x] **Empty state:** explain when no products match a category or search query.
- [x] **Invalid query state:** normalize invalid page values and unsupported filter values safely.
- [x] Ensure old results are not presented as if they belong to a newly selected filter.
- [x] Avoid unnecessary duplicate API requests where reasonably possible.
- [x] Keep the interface usable when a request fails.

---

## 6. Responsive Design & Accessibility

**Progress: 100%**

`██████████` 100%

- [x] Implement mobile, tablet, and desktop layouts.
- [x] Check product grid column changes at responsive breakpoints.
- [x] Ensure search, category controls, and pagination remain usable on small screens.
- [x] Use semantic HTML elements.
- [x] Provide meaningful image alt text.
- [x] Ensure interactive elements are keyboard accessible.
- [x] Provide visible focus states.
- [x] Check text contrast and readable content sizes.
- [x] Avoid layout shifts when product images load.

---

## 7. Testing & Quality Checks

**Progress: 93%**

`█████████░` 93%

- [x] Run TypeScript checks.
- [x] Run ESLint.
- [x] Run the production build.
- [x] Test the default listing.
- [x] Test category filtering and switching back to all products.
- [x] Test search, empty search results, and clearing search.
- [x] Test pagination with the default listing, a category, and search results.
- [x] Confirm changing category/search resets pagination.
- [x] Test direct visits to a product detail URL.
- [x] Test invalid product IDs.
- [x] Test loading and empty states.
- [ ] Test API failure/error messages and retry behavior.
- [x] Test browser refresh, back, and forward navigation with URL filters.
- [x] Check responsive behavior on mobile, tablet, and desktop.
- [x] Check the browser console for runtime errors and avoidable warnings.

> Manual browser checks are marked complete based on the user's report; the API failure/retry test remains pending.

---

## 8. README & Submission

**Progress: 100%**

`██████████` 100%

### README

**Progress: 100%**

`██████████` 100%

- [x] Add a project overview and description.
- [x] List technologies and dependencies.
- [x] Include installation instructions.
- [x] Explain how to run the application locally.
- [x] Document available scripts and commands.
- [x] List implemented features.
- [x] Explain the project structure.
- [x] Explain important technical decisions, especially state management and data fetching.
- [x] Document required environment variables using `.env.example` (without real secrets).
- [x] List known limitations or unfinished features.

### Submission

**Progress: 100%**

`██████████` 100%

- [x] Push the source code to a GitHub repository.
- [x] Ensure the repository is accessible to the evaluation team.
- [x] Deploy the application to Vercel or a similar platform.
- [x] Verify the deployed application is publicly accessible.
- [x] Add the live deployment URL to the README.
- [x] Perform a final smoke test on the deployed application.

---

## 9. Definition of Done

**Progress: 90%**

`█████████░` 90%

The assignment is ready for submission when:

- [x] The application uses Next.js 16 App Router and TypeScript.
- [x] Product listing, categories, category filtering, and pagination work.
- [x] Search works if included.
- [x] Product details work if included.
- [x] Loading, error, and empty states are handled.
- [x] The UI is responsive and follows the supplied design reference.
- [x] API logic is separated from UI components.
- [x] URL state stays in sync with filters and pagination.
- [x] TypeScript, lint, and production build checks pass.
- [x] README, GitHub repository, and live deployment are ready.

---

## References

### Assignment requirements

- Frontend Engineer — Take-Home Assignment (provided PDF).

### Official documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Next.js `src` Folder](https://nextjs.org/docs/app/api-reference/file-conventions/src-folder)
- [Next.js Page and `searchParams`](https://nextjs.org/docs/app/api-reference/file-conventions/page)
- [Next.js `useSearchParams`](https://nextjs.org/docs/app/api-reference/functions/use-search-params)
- [DummyJSON Product API Documentation](https://dummyjson.com/docs/products)