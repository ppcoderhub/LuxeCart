# Accessibility & Performance Audit

## Implemented checks
- [x] Semantic `header`, `nav`, `main`, `section`, `article` and `footer` landmarks.
- [x] One primary page heading and logical heading hierarchy.
- [x] Search input and category controls have accessible labels.
- [x] Icon-only wishlist buttons have descriptive `aria-label` values and `aria-pressed`.
- [x] Visible keyboard focus styles.
- [x] Product images include descriptive `alt` text, `loading=\"lazy\"` and `decoding=\"async\"`.
- [x] Product details route is lazy-loaded with `React.lazy` and `Suspense`.
- [x] Reduced-motion preference is respected in CSS.
- [x] Responsive layout supports narrow screens.

## Performance optimizations
- Route-level code splitting for the product detail page.
- Vite vendor chunk splitting for React dependencies.
- Lazy image loading for product photography.
- No large UI framework or charting dependency.
- CSS is kept in a single compact stylesheet.

## How to verify
1. Run `npm run build` and confirm the `dist` folder is generated.
2. Run `npm run preview` and test the production build.
3. Open Chrome DevTools → Lighthouse.
4. Run audits for **Performance**, **Accessibility**, **Best Practices** and **SEO** on both the home page and a product details page.
5. Record the actual Lighthouse scores here after running the audit. Scores are environment-dependent and are intentionally not pre-filled.

## Manual keyboard test
- Press `Tab` from the top of the page and confirm focus is visible.
- Use `Tab` / `Shift + Tab` to reach navigation, search, filters, wishlist and product links.
- Press `Enter` on a product card link to open its details.
- Use browser back to return to the catalogue.
