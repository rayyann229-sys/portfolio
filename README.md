# Sulehri Endeavours - Portfolio Website

A high-performance, responsive portfolio website for **Nadeem Sulehri** (CEO & Founder of Sulehri Endeavours). Built with clean, semantic HTML5, modern CSS, and vanilla JavaScript, optimized for fast loading and visual appeal.

## Deployment on Vercel

This project is fully configured and optimized to be deployed **exactly for Vercel**.

### Key Configurations Done
- **`vercel.json`**: Configured with professional static site features:
  - `cleanUrls: true` to serve pages without `.html` extensions.
  - `trailingSlash: false` to redirect and standardize URL structures.
  - Custom cache-control headers for static assets (`/assets/*`, `style.css`, and `script.js`) with `public, max-age=31536000, immutable` to ensure ultra-fast load times on Vercel's global Edge Network.

### How to Deploy

#### Option 1: Automatic Git Integration (Recommended)
1. Push this repository to your GitHub account (on the `arena/019f9ad8-portfolio` or `main` branch).
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New** > **Project**.
3. Import this repository.
4. Vercel will automatically detect that it's a static site. No build command or install command is needed.
5. Click **Deploy**. Vercel will build and host your portfolio at a production-ready `.vercel.app` URL with SSL, custom domain support, and lightning-fast global CDN delivery.

#### Option 2: Deploy using Vercel CLI
If you have the [Vercel CLI](https://vercel.com/download) installed locally:
1. Run the following command in the project root:
   ```bash
   vercel
   ```
2. Follow the prompts to log in, link the project, and deploy.
3. For a production deployment, run:
   ```bash
   vercel --prod
   ```

## Project Features
- **Modern & Responsive Design:** Sleek layout with fully responsive styling optimized for mobile, tablet, and desktop devices.
- **Intro Splash Video:** Custom brand introduction video with skip controls and fallback mechanisms.
- **Animated Top Progress Bar:** Visual indicator showing reading progress on scroll.
- **Scroll Animations & Interactive UI:** Built using standard intersection observers and animations.
