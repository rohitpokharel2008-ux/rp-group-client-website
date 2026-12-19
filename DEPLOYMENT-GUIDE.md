# Cloudflare Pages Deployment Guide

This project is plain HTML, CSS and JavaScript. No build command is required.

## Deploy using Cloudflare Pages Direct Upload
1. Extract `business-website-demo.zip` on your computer.
2. Sign in to the Cloudflare dashboard.
3. Open **Workers & Pages** → **Create application** → **Pages** → **Upload assets** (the labels may vary slightly).
4. Give the project a name, for example `simpani-restaurant-demo`.
5. Upload the extracted project folder contents. Ensure `index.html` is at the top level of the uploaded directory, alongside `about.html`, `services.html`, `gallery.html`, `contact.html`, `css/` and `js/`.
6. Deploy. Cloudflare will provide a `pages.dev` URL.
7. Open the deployed URL on mobile and desktop and test all navigation links and the contact form behavior.

## Alternative: Git integration
1. Create a GitHub repository and upload the contents of this project.
2. In Cloudflare Pages, choose **Connect to Git** and select the repository.
3. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (or the repository root, depending on the dashboard field).
4. Save and deploy.

## Before sharing with the restaurant owner
This is a demo, not a verified production website. Update the contact details and replace sample images; confirm the service descriptions, exact location and business facts with the owner first.
