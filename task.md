# URGENT: Complete Responsive Fix – Saboo Foods Website

I need you to fix the responsiveness of the existing Saboo Foods website completely. This is a high-priority task. The website is already live, and the current mobile experience is broken.

I have attached a screenshot from an Android phone showing the exact problem. Inspect that screenshot and use it as a reference for identifying and fixing the issue.

**Do not just provide recommendations or a report. Inspect the existing code, implement the fixes, run the website, test it at different screen sizes, and resolve the issues you find.**

## 1. CRITICAL: Fix the Mobile Navbar First

The current navbar has a serious mobile responsiveness problem.

In the attached Android screenshot:
- The Saboo Foods logo and brand name occupy too much horizontal space.
- The "Make an enquiry" button is cut off on the right side.
- The hamburger menu icon is not visible.
- The navigation layout does not adapt correctly to the mobile screen width.
- The navbar appears to retain a desktop-style layout on a mobile device.

### Required mobile navbar behavior

For mobile screen sizes:

1. Display the Saboo Foods logo and brand name properly.
2. Display a clearly visible hamburger menu icon on the right.
3. Hide the desktop navigation links.
4. Do not allow the enquiry button to push the logo or hamburger icon outside the viewport.
5. The logo must maintain its original proportions without becoming excessively large.
6. Keep the navbar within 100% of the available screen width.
7. Add appropriate horizontal padding.
8. Ensure the hamburger icon is vertically and horizontally aligned.
9. Ensure there is no horizontal scrolling.
10. Keep the navbar sticky or fixed only if that is how the existing design works.

### Hamburger menu functionality

The hamburger icon must actually work.

When tapped:
- Open a clean mobile navigation drawer or dropdown.
- Display the existing website navigation links.
- Include Home, Our Story, Products, and Contact or the corresponding existing routes.
- Include the "Make an enquiry" action in the mobile menu.
- Allow users to close the menu using a close icon.
- Close the menu after selecting a navigation link.
- Close the menu when the user taps outside it, where appropriate.
- Prevent background scrolling while an overlay drawer is open.
- Ensure the menu appears above page content and is not hidden behind other elements.
- Support touch interactions on Android and iOS.

Do not create a decorative hamburger icon that does nothing. It must be fully functional.

### Desktop navbar

For desktop and large laptop screens:
- Preserve the existing desktop navbar design.
- Keep the existing logo, navigation, spacing, and enquiry button.
- Do not unnecessarily change the desktop appearance.
- Ensure the navigation does not overlap at smaller laptop widths.

**Important:** Use a proper responsive breakpoint based on the actual space required by the navbar. Do not rely only on a standard breakpoint if the navigation starts overflowing earlier.

## 2. Complete Responsive Audit of the Entire Website

Do not fix only the navbar. Audit every page and section.

Check:
- Homepage
- Header and navigation
- Hero section
- Hero headings and paragraphs
- Hero images and product images
- Explore the range button
- Meet Saboo Foods link
- Product sections
- Product cards and grids
- Our Story page
- About sections
- Contact page
- Contact form
- Footer
- All buttons, links, dropdowns, menus, and overlays

Every section must adapt correctly to the available screen size.

## 3. Devices and Screen Sizes to Support

Test the website across all of the following categories.

### Mobile phones

- iPhone SE
- iPhone 13 / 14
- iPhone 15 / 16
- iPhone Pro Max
- Android phones with 320px, 360px, 375px, 390px, 412px, and 430px widths
- Small-screen Android devices
- Large-screen Android devices

### Tablets

- iPad Mini
- iPad
- iPad Pro
- Android tablets
- Portrait and landscape orientations

### Laptops and desktops

- MacBook Air
- MacBook Pro
- Windows laptops
- 1280px laptop screens
- 1366px laptop screens
- 1440px desktop screens
- 1920px desktop screens
- Large external monitors

Test at these viewport widths as well:

`320, 360, 375, 390, 412, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920`

Also test intermediate widths, especially around responsive breakpoint transitions.

## 4. Homepage Hero Section – Fix the Mobile Layout

The attached screenshot also shows the homepage hero section.

Preserve the current design and improve its responsive behavior.

Requirements:
- The hero heading must fit within the screen.
- Text must wrap naturally without clipping.
- Maintain the intended typography and italic styling.
- Paragraphs must have comfortable line spacing.
- Buttons must fit without being cut off.
- If two buttons cannot fit comfortably in one row, stack them or adjust their arrangement appropriately.
- Product imagery must scale proportionally.
- Images must not overflow the screen.
- Maintain appropriate spacing between text, buttons, and images.
- Avoid excessive empty space or cramped layouts.

The mobile layout should look intentionally designed, not like a desktop layout squeezed into a phone.

## 5. Responsive Design Rules

Apply these rules consistently:

- Use a mobile-first responsive approach.
- Use Flexbox and CSS Grid appropriately.
- Use fluid widths and `max-width` constraints.
- Use `clamp()` for responsive typography where useful.
- Avoid fixed widths that cause overflow.
- Avoid fixed heights on content sections unless absolutely necessary.
- Use responsive image sizing and appropriate `object-fit`.
- Ensure buttons have comfortable touch targets.
- Make forms usable on narrow screens.
- Ensure text and images never overlap.
- Account for iPhone safe areas and notches.
- Ensure mobile navigation works in both portrait and landscape.
- Ensure browser zoom and larger system text do not break the layout.

Do not use arbitrary CSS overrides without understanding the existing styles. Check for conflicting media queries, excessive specificity, fixed dimensions, and incorrect positioning.

## 6. Preserve the Existing Website Design

This is extremely important.

I do not want a redesign.

- Preserve the existing Saboo Foods branding.
- Preserve the logo and its original proportions.
- Preserve the existing color palette.
- Preserve the existing fonts and typography.
- Preserve the existing button styles.
- Preserve the existing desktop design.
- Preserve existing product images and assets.
- Preserve the original visual identity and Figma-inspired layout.

Only change what is necessary to make the website responsive and functional.

Do not introduce unnecessary animations, libraries, dependencies, or new design elements.

## 7. Functional Testing

After implementation, verify:

- Hamburger icon appears at the correct mobile breakpoints.
- Hamburger menu opens and closes.
- Every mobile navigation link works.
- Enquiry button works.
- Header does not overflow.
- No content is cut off.
- No horizontal scrollbar appears.
- Images load correctly.
- Buttons remain clickable.
- Contact form remains functional.
- Our Story navigation works.
- Footer remains properly aligned.
- Desktop navigation remains unchanged.

Test the website in browser-based device emulation and, where possible, verify actual mobile browser behavior.

## 8. Technical Requirements

- Work within the existing React + TypeScript project.
- Reuse existing components wherever possible.
- Do not duplicate the navbar implementation unnecessarily.
- Keep responsive styles organized and maintainable.
- Do not break existing backend APIs or integrations.
- Do not break the working contact form or Google Workspace SMTP integration.
- Do not reintroduce Coming Soon functionality.
- Do not create unnecessary project folders.
- Keep the existing development workflow.

Continue using the existing command:

`npm run dev`

## 9. Final Mandatory Verification

Do not consider this task complete just because CSS changes have been made.

Before finishing:

1. Start the application.
2. Open the homepage.
3. Reproduce the attached Android screenshot's viewport.
4. Confirm that the navbar no longer gets cut off.
5. Confirm that the hamburger icon is visible and functional.
6. Test all specified mobile, tablet, laptop, and desktop widths.
7. Check the Our Story and Contact pages too.
8. Fix every responsive issue discovered.
9. Recheck the desktop design to ensure it has not been damaged.
10. Check the browser console for errors.

### Final acceptance criteria

The work is complete only when:

- The mobile navbar displays the logo and hamburger icon correctly.
- No navigation element is cut off.
- The mobile menu works correctly on touch devices.
- Every website page is responsive.
- The website works on iPhones, Android phones, iPads, MacBooks, Windows laptops, and desktop monitors.
- There is no unintended horizontal scrolling.
- The existing visual design is preserved.
- Existing website functionality continues working.

**Do not stop after fixing the navbar. Complete the entire responsive audit and fix all discovered issues. Do not mark any device as tested unless you have actually tested it.**