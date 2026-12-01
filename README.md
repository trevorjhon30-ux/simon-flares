# Simon Flares — With a grateful heart

A static, mobile-friendly gratitude and account-details page. No build step, database, or payment integration is needed.

## Before sharing

1. Open `content.js` in a text editor.
2. Replace each `Account holder name to be added` with the correct holder name. The supplied account numbers are included exactly as provided.
3. Edit `message`, `verse`, and `verseReference` as desired. Keep text inside quotes, and escape any quotation marks inside the text with a backslash (`\"`).
4. To add an account, copy an account line and change its values. Separate account entries with commas. To remove one, delete its line and ensure remaining entries are comma-separated. Keep account numbers in quotation marks so long numbers remain exact.
5. Save the file and open `index.html` in a browser to preview.

## Existing website

The production address is `https://simon-flares.trevorjhon30.workers.dev/`. Keep using this exact address for QR codes and public links.

## Publish for free on Cloudflare Pages

1. Sign in to the Cloudflare dashboard and select **Workers & Pages**.
2. Choose **Create application**, then **Get started** under Pages, and choose **Drag and drop your files** (Cloudflare may update the wording).
3. Give the project a name such as `simon-flares`, select **Create project**, and upload this folder containing `index.html`, `styles.css`, `content.js`, and `app.js`. The exact URL depends on name availability.
4. Deploy and open the resulting `https://YOUR-PROJECT.pages.dev` production URL. Confirm all details and test each copy button on a phone.
5. Create PNG and SVG QR codes using that exact production URL. Test them with a phone before printing or distributing. Use a QR generator you trust; the URL is public.

## Update without changing the QR code

1. Edit `content.js`, save it, and preview `index.html`. Verify the details carefully.
2. In the Cloudflare dashboard, open **Workers & Pages**, then open the existing **simon-flares** Worker.
3. Redeploy the updated files to that same Worker using the same upload or Git-based method used for the original deployment. If connected to Git, commit and push the changes to its production branch; if uploaded directly, create a new deployment using the updated files.
4. Open `https://simon-flares.trevorjhon30.workers.dev/` and check that the changes appear. Cloudflare may take a short time to propagate the update.

The existing QR code continues to work as long as this production URL stays the same. Do not create a separate Pages project if you want to retain the current `workers.dev` URL.

The page uses Google Fonts when available, with system fallbacks if unavailable. Account details are publicly visible to anyone with the link; do not include confidential information.
