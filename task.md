# MASTER TASK: Saboo Foods – Coming Soon Landing Page & Scheduled Website Launch

Act as a senior full-stack developer and UI/UX designer.

I want to implement a temporary **Coming Soon / Website Launch Countdown** experience for the Saboo Foods website.

The purpose is to keep the entire main website inaccessible to public visitors until the official launch date and time.

Until the launch time arrives, visitors must see ONLY the Coming Soon page.

Once the configured launch date and time arrive, the website should automatically become fully accessible without requiring manual intervention.

IMPORTANT: For now, implement the complete Coming Soon page and countdown functionality. I will provide the exact launch date and time later.

---

## 1. Website Access Control – Highest Priority

Implement a global website launch mode.

There must be two states:

**STATE 1: COMING SOON MODE**

Before the official launch date and time:

- Display only the Coming Soon page.
- Hide the existing homepage.
- Hide all product pages.
- Hide the About Us page.
- Hide the Our Story page.
- Hide the Contact Us page.
- Hide all other public website pages.
- Prevent direct access to internal website routes.
- Prevent visitors from accessing the main website through manually entered URLs.
- Ensure refreshing the browser does not bypass Coming Soon mode.
- Ensure search engines and social previews do not expose unfinished website content.

Every public route must redirect to or render the Coming Soon page.

**STATE 2: LIVE WEBSITE MODE**

Once the official launch date and time are reached:

- Automatically disable Coming Soon mode.
- Make the complete existing website accessible.
- Restore all original routes and pages.
- Restore all existing website functionality.
- Do not require a manual deployment or code change at launch time.

The transition must happen automatically based on the configured launch timestamp.

## 2. Coming Soon Page – UI Design

Create one premium, visually appealing, professional Coming Soon landing page for Saboo Foods.

Use the existing project assets, branding, logos, colors, and available fonts.

The page should communicate that Saboo Foods is preparing for its official launch.

Design direction:

- Premium food/snack brand aesthetic.
- Modern, minimal, elegant visual design.
- Warm and inviting appearance.
- Strong typography and visual hierarchy.
- Beautiful use of the existing Saboo Foods branding.
- Smooth and subtle animations.
- Fully responsive across desktop, tablet, and mobile.

Do not redesign the existing main website.

This is a separate temporary launch experience.

## 3. Page Content

Use the following initial content:

Brand: SABOO FOODS

Main Heading:

**Something Delicious Is Coming!**

Supporting Text:

"We've been working behind the scenes to bring you something special. A new snacking experience, crafted with passion and made to bring a little more joy to your everyday moments."

Location / Brand Identity:

"Rooted in Nagpur. Made for snack lovers everywhere."

Launch Message:

"Get ready. We're almost there!"

Use a professional typography combination that matches the existing Saboo Foods branding.

Do not invent business history, manufacturing claims, certifications, or product claims.

## 4. Countdown Timer

Create a prominent live countdown timer.

Display four countdown units:

- DAYS
- HOURS
- MINUTES
- SECONDS

Example visual:

00 DAYS : 12 HOURS : 45 MINUTES : 30 SECONDS

Requirements:

- Update the countdown every second.
- Use the official launch timestamp as the countdown target.
- Calculate the remaining time accurately.
- Handle timezone correctly.
- Use Asia/Kolkata (IST) as the default timezone.
- Avoid browser-dependent timezone errors.
- Ensure the timer works correctly after refreshing the page.
- Do not hardcode a fake launch date.
- Do not start the countdown using an arbitrary duration.

For now, create a centralized launch configuration with the launch timestamp left unconfigured.

When the timestamp is not configured, show:

"OUR BIG DAY IS APPROACHING"

And display an attractive Coming Soon state instead of a fake countdown.

I will provide the exact launch date and time later.

## 5. Automatic Website Activation

When the countdown reaches zero:

1. Update the launch state to LIVE.
2. Disable Coming Soon mode.
3. Allow access to the original website.
4. Automatically redirect visitors to the main homepage.
5. Ensure visitors already viewing the Coming Soon page are also redirected.
6. Ensure subsequent visits open the actual website.

The launch state must be consistent across visitors and devices.

Do not rely exclusively on client-side JavaScript to control website access.

Implement the access restriction at the server, hosting, or edge-routing level wherever the current deployment platform supports it.

If the current hosting setup is static-only, identify the limitation and implement the appropriate hosting-level redirect or access-control configuration. Do not claim the website is protected if only the frontend is hiding its pages.

## 6. Launch Configuration

Create one centralized configuration for the launch.

Suggested configuration:

```ts
export const launchConfig = {
  comingSoonEnabled: true,
  launchDateTime: null,
  timezone: "Asia/Kolkata"
};
```

The actual launch date and time will be provided later.

Keep the configuration easy to update.

Once I provide the launch time, I should only need to update the centralized launch configuration.

Do not scatter launch timestamps throughout multiple files.

Use the server's trusted clock for access-control decisions.

## 7. Responsive Design

The Coming Soon page must work perfectly on:

- Desktop
- Laptop
- Tablet
- Android phones
- iPhones

Ensure:

- No horizontal scrolling.
- No overflowing countdown numbers.
- Proper mobile typography.
- Responsive spacing.
- Correct image scaling.
- Smooth animations.
- Fast page loading.

## 8. Project Architecture Requirements

Follow my existing React + TypeScript project structure.

Important existing requirements:

- Do not create another project.
- Do not create a separate root-level server folder.
- Do not create a separate contact or landing-page application.
- Keep frontend source code inside the existing src directory.
- Keep server-only code, if needed, isolated within src/backend.
- Do not expose server-side code to the browser bundle.
- Do not generate dist-server.
- Do not create duplicate configurations.
- Reuse existing packages and configurations wherever possible.

The only development command I want to use is:

`npm run dev`

Preserve the existing backend and contact form functionality.

## 9. SEO and Website Visibility

While Coming Soon mode is active:

- Use an appropriate Coming Soon page title.
- Use a relevant meta description.
- Return an appropriate HTTP 503 Service Unavailable response with a Retry-After header when supported by the hosting architecture.
- Prevent unfinished public pages from being indexed.
- Ensure old page URLs cannot reveal the original website.

Once the website launches, restore normal SEO metadata and indexing behavior.

## 10. Testing Requirements

Before completing implementation, test the following:

1. Open the website homepage.
2. Open the website directly using a product URL.
3. Open the Our Story URL.
4. Open the Contact Us URL.
5. Refresh the browser.
6. Try accessing an old bookmarked URL.
7. Confirm every public route displays only the Coming Soon page.
8. Verify the countdown updates correctly.
9. Test a simulated launch timestamp in the past.
10. Test a simulated launch timestamp in the future.
11. Verify automatic transition to the original website.
12. Verify the contact form and all existing functionality work after launch.

Use a temporary test timestamp for testing only. Do not leave it as the production launch time.

## 11. Important Restrictions

- Do not delete existing website pages.
- Do not delete product data or assets.
- Do not modify the existing website design.
- Do not break existing backend APIs.
- Do not remove the contact form implementation.
- Do not change the domain configuration unnecessarily.
- Do not make the main website accessible before the launch time.
- Do not use a fake countdown.
- Do not require a manual code change when the countdown expires.

## 12. Final Deliverables

After implementation, provide:

1. Completed Coming Soon page.
2. Live countdown timer.
3. Centralized launch configuration.
4. Global website access restriction.
5. Automatic website activation mechanism.
6. Responsive desktop and mobile design.
7. Hosting/deployment requirements.
8. Testing results.
9. Exact file locations where the launch date and time will be configured.

FINAL OBJECTIVE:

Until the official launch time, the entire public-facing Saboo Foods website must remain inaccessible and visitors must see only the Coming Soon page.

At the exact configured launch time, the original Saboo Foods website must automatically go live and become accessible to everyone.

Implement the Coming Soon experience now. Leave the actual launch timestamp unconfigured until I provide it.