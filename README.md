# Finn's Lawns website

Static HTML and CSS site. No build tools, paid dependencies or server required.

## Preview in GitHub Codespaces
1. Switch to `development/first-build` on GitHub, then choose Code > Codespaces > Create codespace on development/first-build.
2. Open Terminal and run `npm run dev` (or `pnpm dev` if pnpm is already available).
3. Open the forwarded port 3000 in your browser. Keep port visibility Private. Refresh after editing HTML or CSS.
4. Press Ctrl+C to stop the preview. Run `npm run check` for a server syntax check.

The dev container provides Node.js 22 and npm. There are no third-party dependencies, so no package installation is required. If using an existing Codespace, pull the branch and rebuild the container if necessary. GitHub Pages continues to serve the static website directly; Node is for preview only.

## Update the site
- Edit index.html for text, price, service areas and contact details. CSS is in the style section.
- favicon.svg is the original grass icon. assets/lawn-hero.svg contains a cropped JPEG from Finn's original photos.
- Use only approved images; remove GPS/EXIF metadata and identifiable private property details before committing to this public repository.
- Preview locally by downloading the branch and opening index.html in a browser, or run python -m http.server 8000 from the repository folder.

## Before merging into main
- Review all photos, complete the requested shadow edit, and confirm customer/property permissions where needed.
- Check the layout at 320, 390, 768 and 1440px, keyboard navigation, email links and image loading.
- Approve privacy and service terms; confirm GST and price information.
- Add a raster social-sharing image and canonical URL, then remove the temporary noindex,nofollow meta tag at launch.
- Obtain Finn and Mum's approval before merging.
- Configure GitHub Pages from main / root, custom domain www.finnslawns.com.au and enforce HTTPS after DNS validation.
