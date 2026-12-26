# Traveliyn Buddy website maintenance

[Live website](https://www.traveliynbuddy.com/) · [GitHub repository](https://github.com/Jibrandar/Traveliynbuddy) · [Sitemap](https://www.traveliynbuddy.com/sitemap.xml)

Use this guide to change the public GitHub Pages website. The homepage is `index.html` at the repository root. Keep the site files there. The live site has no `dist` folder.

## Start here

1. Open the repository folder in a text editor such as VS Code. Open a terminal in the folder containing `index.html`, `content/` and `build-seo.cjs`.
2. Start from the latest `main`. If you have a checkout on another branch, check `git status` first and save any unfinished work. The commands below create a new branch. Choose a different branch name for each update.
3. Edit the source files in the table below and save them as UTF-8. Run the [checks and rebuild](#check-and-preview) before publishing.

```sh
git fetch origin
git switch --no-track -c update-summer-tours origin/main
```

For a **first checkout**, use `git clone https://github.com/Jibrandar/Traveliynbuddy.git` and then `cd Traveliynbuddy` before the commands above. Install Git and Node.js for editing and publishing. The site scripts use built-in Node modules. No npm install is needed.

## Where to make changes

| Change | Edit |
| --- | --- |
| Tours, itinerary days, pickup cities, booking choices | [content/packages.js](content/packages.js) |
| Destination names, visit advice and suggested duration | [content/destinations.js](content/destinations.js) |
| Homepage slides and gallery order | [content/photos.js](content/photos.js) |
| Phone, address, public email, WhatsApp, slideshow speed | [content/settings.js](content/settings.js) |
| Experiences, seasons, services, booking steps, FAQs and reviews | [content/planning.js](content/planning.js) |
| Homepage navigation, About, footer and social links | [index.html](index.html) |
| Shared tour and guide page headers, footers and forms | [package.html](package.html) and [destination.html](destination.html) |
| Tour and guide detail layouts | [package-template.cjs](package-template.cjs) and [destination-template.cjs](destination-template.cjs) |
| Photos, logo, credits and fonts | [images/](images/), [images/credits.txt](images/credits.txt) and [fonts/](fonts/) |
| Base layout, visual overrides, planning section styling | [style.css](style.css), [theme.css](theme.css) and [planning.css](planning.css) |
| Search titles, descriptions, sharing images, structured data and sitemap generation | [build-seo.cjs](build-seo.cjs) |
| Custom website address | [CNAME](CNAME) and the GitHub Pages domain settings |

**Generated files get overwritten.** Change the source entries and templates before rebuilding. The build writes `*-tour.html`, `*-travel-guide.html`, `robots.txt`, `sitemap.xml`, and parts of `index.html`. It replaces the homepage search metadata and the contents of `#cards` and `#guides`. Keep the surrounding containers in place.

## Add, edit or remove a package

### Add a tour

In `content/packages.js`, copy a complete object inside `packageList` or use the example below. Paste it immediately after the opening `[` so its trailing comma separates it from the next tour. Keep one copy of the surrounding list declaration. Use straight quotes and separate entries with commas.

```js
{
  "id": "srinagar-weekend",
  "enabled": true,
  "name": "Srinagar Weekend",
  "region": "Kashmir",
  "image": "dal.jpg",
  "caption": "Dal Lake, Srinagar",
  "destinations": ["srinagar"],
  "route": "Srinagar and Dal Lake",
  "summary": "Spend two days exploring Srinagar.",
  "overview": "Combine a lakeside evening with a morning garden visit.",
  "ideal": "Short breaks",
  "from": "Srinagar",
  "to": "Srinagar",
  "stays": "1 night in Srinagar",
  "tip": "Confirm the pickup time before arrival.",
  "days": [
    "Arrive in Srinagar and visit Dal Lake.",
    "Explore the gardens before departure."
  ]
},
```

- **ID and URL** — Use a unique ID with lowercase letters, numbers and hyphens. This example creates `srinagar-weekend-tour.html`. Keep the ID when changing a title to preserve published links.
- **Itinerary** — Add, edit or remove one quoted line per day in `days`. Update `stays`, route and arrival/departure details to match. The site calculates duration from the number of days.
- **Search** — Keep spelling consistent for `region` and `from`. The finder groups tours into 1–4, 5–6 and 7+ days. Check any manually written region links in the homepage footer when adding a new region.
- **Destinations** — Each value in `destinations` must match a guide's `slug`. The build creates links between tours and guides.
- **Display order** — Move the entire object, including its itinerary, to change card and booking list order.

### Hide, restore or delete a tour

1. To pause a tour, set `"enabled": false`. To delete it permanently, remove its complete object from `packageList`. Keep the commas between remaining objects.
2. Search for its exact ID across the project. Update or remove matching `experiences[].trip` entries in `content/planning.js` and any manually written links.
3. Rebuild. **The build does not delete old pages.** To take the page offline, remove its exact generated HTML file as well. For the example above, if the file was previously committed, run `git rm -- srinagar-weekend-tour.html`. Never delete `package.html` or the template.
4. Check the cards, search results, booking dropdown, related guides and sitemap. A removed URL will stop working for visitors with old bookmarks. If it still receives traffic, consider keeping a replacement page linking to an available tour.
5. To restore a paused tour, set `enabled` back to `true`, restore any planning links and rebuild. The page is generated again.

## Manage destinations

1. Copy a complete entry in `guides` in `content/destinations.js`. Choose a unique `slug` such as `yusmarg`. Set `name`, `region`, `image`, `caption`, `summary`, `intro`, `first`, `second` and `time`. The last three fields supply visit advice and suggested time.
2. Add the slug to the `destinations` array in every tour that visits the place. Optionally link a season using `place: "yusmarg"` in `content/planning.js`.
3. Rebuild and check `yusmarg-travel-guide.html` and its related tours. Change the display name while retaining the slug to preserve the URL.
4. To remove the guide, remove its slug from **all** packages, including paused ones. Update seasonal links, delete the guide object, rebuild and remove the old generated guide file. Check that no links to it remain.

## Photos, slides and branding

- Put optimized photos in `images/`. Match filename, extension and letter case exactly. Keep attribution in `images/credits.txt` where needed.
- In `content/photos.js`, copy a `slides` entry and update `image`, `caption`, `name` and `copy`. For `galleryPhotos`, use an entry such as `{ image: "dal.jpg", caption: "Dal Lake, Srinagar" }`. Move entries to reorder them. Keep at least one in each list.
- To remove a photo, delete its entries first. Search for its filename in packages, guides, planning content, HTML, CSS and `build-seo.cjs` before deleting the image. The initial homepage image and social sharing image can have separate references.
- Set `SLIDE_MS` in `content/settings.js` to a positive number. For example, `5000` is five seconds. This affects both slideshows.
- Replace `images/traveliyn-buddy.png` with a square PNG to update the logo and icons together. If changing the filename, search the three source HTML files and the SEO script for the old name. Rebuild and check the header, footer and browser tab.
- For a business rename, search for the old name in source HTML, JavaScript, content, templates and the SEO script. Include email subjects, sender labels, image alt text and WhatsApp greetings.

## Planning sections and homepage

Edit the arrays in `content/planning.js`. Copy a neighboring entry to add one, move it to reorder or remove the complete entry to delete it.

| List | Required content |
| --- | --- |
| `experiences` | `title`, `image` and `trip` matching an enabled package ID |
| `seasons` | `name`, `months`, `title`, `image`, `place` matching a guide slug, and `text` |
| `services` and `steps` | Pairs such as `["Airport pickup", "Confirm your flight details."]` |
| `questions` | Pairs such as `["Can I change my dates?", "Contact us to check availability."]` |
| `reviews` | Objects with `name` and `quote`. Use genuine reviews with permission. Set `reviews: []` to hide them. |

Keep at least one season. When hiding an entire homepage section, check both navigation and footer links. Preserve IDs used by scripts. For a new section, give it a unique ID and link to it with an anchor such as `href="#travel-tips"`. Check mobile layout and keyboard access.

## Business details and automatic email

Edit `COMPANY` in `content/settings.js` for the displayed address, email and phone. Leave a value empty to leave the corresponding detail blank. Use digits including the country code for `whatsapp`. An empty WhatsApp number opens the contact picker. Update Instagram and Facebook links in the footer of `index.html`.

**Changing the public email does not change the enquiry inbox.** Web3Forms routes submissions using the public `access_key`. The intended business inbox is `traveliynbuddy@gmail.com`.

1. Confirm the recipient in the [Web3Forms dashboard](https://app.web3forms.com/) and get its public form key. Never commit passwords, login codes or private API credentials.
2. In `index.html`, update both `access_key` inputs, one inside `#contact-form` and one inside `#booking-form`. Update the booking key once each in `package.html` and `destination.html`. The `#trip-search` form only filters tours.
3. Keep `method="post"` and `action="https://api.web3forms.com/submit"`. Keep the hidden `botcheck` checkbox unchecked. To change the incoming email subject or sender label, edit the hidden `subject` or `from_name` values.
4. To add a field, put a labeled input with a unique `name` inside the appropriate form. Repeat booking field changes in all three source files. For example, `<label>Preferred hotel<input name="hotel"></label>`. Keep the existing `package` and `arrival` fields unless you also update `book()` in `script.js`.
5. Rebuild and search all HTML for the old key. After publishing, open a fresh browser tab, make a labeled test submission for each form and confirm receipt in the intended inbox. A confirmation page alone cannot verify email delivery. Check spam and the provider's settings if a message is missing.

## Check and preview

Run from the repository root after each content update. Stop and fix any errors before publishing.

```sh
node --check content/planning.js
node check-content.cjs
node build-seo.cjs
git status --short
git diff --stat
```

The content checker verifies required fields, IDs, destination references, photos and slide timing. The build refreshes pages, metadata, sitemap and robots rules. Neither checks every planning link, email delivery or stale page. Review new files in `git status` as well as tracked changes.

Open `index.html` in a browser. If Python is installed, you can also run `python -m http.server 8000 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Forms still point to the real inbox during local previews.

- Check desktop and mobile navigation, slides, gallery and FAQ sections.
- Search for the changed trip. Open its detail page and confirm the correct package appears when you select **Book Now**.
- Test guide links in both directions. Check for missing images and browser console errors.
- Check the homepage title and description, page URLs and [sitemap](sitemap.xml). Removed pages should be absent.

## Publish and roll back

1. Review the changes. Include new images, edited source files, rebuilt pages, sitemap changes and intentional deletions. Stage only the files for this update using your editor's Source Control panel or `git add -- <file>` with each actual path.
2. Review the staged changes and push your branch.

```sh
git diff --cached --stat
git diff --cached --check
git commit -m "Update summer tours and destination guides"
git push -u origin HEAD
```

3. Open [GitHub pull requests](https://github.com/Jibrandar/Traveliynbuddy/pulls). Create a pull request targeting `main`, review the changes and merge it. Wait for the Pages deployment and verify the live site in a fresh tab.
4. For a bad release, use **Revert** on its merged pull request if available. Review and merge the resulting rollback pull request. Check the live site again. To restore a single deleted file instead, recover it from Git history and rebuild any affected pages.

### Domain and search settings

Keep `CNAME` at the repository root. The current value is `www.traveliynbuddy.com`. For a domain change, coordinate DNS, GitHub Pages custom domain settings and HTTPS. Put only the hostname in `CNAME`, then rebuild. Check canonical URLs, `robots.txt`, `sitemap.xml`, sharing previews and any Web3Forms domain restrictions. Update the sitemap in Google Search Console after moving domains.

### If something breaks

| Symptom | First checks |
| --- | --- |
| A whole list disappears | Look for a missing comma, unmatched quote or bracket in the edited content file. Run `node --check` on that file. |
| A card works but its page is missing | Rebuild and include the newly generated HTML in the commit. |
| A deleted trip still opens | Check for its old HTML file and confirm the deletion was published. |
| A photo works locally only | Check exact filename capitalization and that Git tracked the image. |
| An experience or seasonal link disappears | Compare `trip` and `place` with the current package IDs and guide slugs. |
| A visitor sees older content | Confirm the deployed branch and latest Pages deployment, then reload in a fresh tab. |
| A form goes to the wrong email | Compare all four source key fields with the intended Web3Forms account and rebuild. |
