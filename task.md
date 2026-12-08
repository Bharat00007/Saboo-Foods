# Task: Develop a Pixel-Perfect Website from Figma PNG Design

Act as a senior frontend engineer and UI/UX implementation specialist. Your task is to develop a complete, production-quality website using **React + TypeScript**, based on the Figma design PNG that I will upload directly into this Antigravity conversation.

The uploaded PNG is the primary source of truth for the website's visual design. The project already contains an `assets` folder with all the original website assets, including images, icons, logos, illustrations, fonts, and other design resources.

## 1. First, Analyze the Design and Assets

Before writing any code:

1. Carefully inspect the uploaded website PNG.
2. Analyze the complete visual structure, layout, spacing, alignment, typography, colors, backgrounds, borders, shadows, and component dimensions.
3. Identify all sections, navigation elements, buttons, cards, images, forms, and other UI components.
4. Inspect the existing `assets` folder and identify the correct assets corresponding to the PNG.
5. Identify available fonts, image variations, icons, and other resources.
6. Understand the complete page hierarchy and component relationships.

Do not start implementation before understanding the design and available assets.

## 2. Technology Stack

Use the following technology stack:

- React
- TypeScript
- Vite
- Modern CSS (CSS Modules or a well-organized global CSS architecture)
- React Router if multiple pages are required
- Lucide React only when an icon is not available in the provided assets

Use clean, reusable, maintainable, and scalable code.

Do not use JavaScript in place of TypeScript.

## 3. Pixel-Perfect Design Implementation

The most important requirement is visual accuracy.

Recreate the uploaded PNG as closely as technically possible.

Strict requirements:

- Maintain the exact layout and visual hierarchy.
- Match the original spacing, margins, and padding.
- Match font families, font sizes, font weights, and line heights.
- Match all colors, gradients, borders, and shadows.
- Maintain the exact image dimensions, positioning, and aspect ratios.
- Reproduce button shapes, border radii, and component styling.
- Maintain the same alignment and positioning of all elements.
- Reproduce background patterns, decorative elements, and visual effects.
- Preserve the original design's overall look and feel.

**IMPORTANT:** Do not redesign, modernize, simplify, or introduce your own UI/UX ideas. Do not change the design based on your personal preferences.

The uploaded PNG is the design reference, and the implementation must follow it.

## 4. Use Existing Assets

The `assets` folder already contains the website's original assets.

You must:

- Reuse the existing logos, images, icons, illustrations, and other resources.
- Use the correct image for each section.
- Inspect image dimensions and aspect ratios before using them.
- Use provided fonts wherever available.
- Avoid replacing original assets with placeholders.
- Avoid downloading random images from the internet.
- Do not create duplicate assets unnecessarily.
- Do not use emojis as substitutes for original icons.

If an asset is missing, use the closest existing resource and clearly document the missing asset.

## 5. Responsive Implementation

The uploaded PNG represents the primary design reference, but the website must also work properly across different screen sizes.

Implement responsive layouts for:

- Desktop
- Laptop
- Tablet
- Mobile (Android and iOS)

Maintain the original desktop design as closely as possible.

For smaller screens, intelligently adapt the layout without changing the website's original design language, colors, typography, or visual identity.

Prevent:
- Horizontal overflow
- Broken layouts
- Overlapping elements
- Distorted images
- Text clipping
- Inconsistent spacing

## 6. Functional Implementation

Do not build a static screenshot replica.

Implement all visible interactive elements wherever applicable:

- Navigation menus
- Buttons
- Dropdowns
- Tabs
- Forms
- Search functionality
- Cards and clickable elements
- Modals and popups
- Mobile navigation
- Hover and focus states
- Page navigation

If a backend or API is not provided, use clean mock data only where necessary and keep the implementation structured for future API integration.

Do not invent additional features that are not represented in the design.

## 7. Project Architecture

First inspect the existing project structure.

If the project is empty, establish a professional structure similar to:

src/
  assets/
  components/
  pages/
  layouts/
  hooks/
  services/
  types/
  utils/
  styles/
  routes/

public/
assets/

Keep components modular and reusable. Avoid putting the entire website into a single component.

Do not delete, overwrite, or unnecessarily reorganize existing project files.

## 8. Performance and Code Quality

- Use optimized React components.
- Avoid unnecessary re-renders.
- Lazy-load images where appropriate.
- Use proper TypeScript interfaces and types.
- Avoid unnecessary dependencies.
- Follow accessible HTML semantics.
- Add appropriate alt attributes.
- Ensure there are no console errors.
- Ensure there are no TypeScript errors.
- Ensure all assets load correctly.
- Keep the code clean and maintainable.

## 9. Visual Testing and Comparison

After implementation:

1. Run the website locally.
2. Open it in the browser using Antigravity's browser capabilities.
3. Compare the actual website against the uploaded PNG.
4. Check spacing, sizing, alignment, typography, colors, and image positioning.
5. Identify visual differences.
6. Fix the differences.
7. Repeat the comparison until the implementation closely matches the reference.

Do not consider the task complete simply because the website renders successfully.

Visual accuracy is a major acceptance criterion.

## 10. Important Development Instructions

- The uploaded PNG is the final visual reference.
- The existing `assets` folder is the source of original website assets.
- React + TypeScript is mandatory.
- Do not use Shopify, WordPress, or other website builders.
- Do not use generic templates.
- Do not introduce unrelated design elements.
- Do not use placeholder images when original assets exist.
- Do not change the original design.
- Do not stop after creating the homepage if the PNG represents additional pages or sections.
- Preserve the existing project configuration wherever possible.

## 11. Final Deliverables

Once development is complete, provide:

1. Fully implemented React + TypeScript website.
2. Clean and organized project structure.
3. All original assets correctly integrated.
4. Responsive desktop, tablet, and mobile layouts.
5. Functional interactive components.
6. Successful production build.
7. Summary of implemented pages and components.
8. List of any missing assets or incomplete functionality.

**FINAL PRIORITY: DESIGN ACCURACY FIRST, FUNCTIONALITY SECOND, CODE QUALITY THIRD.**

Study the uploaded PNG and existing assets carefully, then implement the website to match the reference as closely as possible. Do not make independent design decisions that conflict with the provided reference.