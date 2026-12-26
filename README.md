# Editing Traveliyn Buddy

This is a static site. Open index.html in Chrome to preview it. No build, database or VPS is needed. Open the files below in a text editor and save as UTF-8.

| File | What to edit |
| --- | --- |
| content/packages.js | Cards, itineraries, booking choices and package details |
| content/destinations.js | Destination cards and guides |
| content/photos.js | Homepage slides and gallery, in display order |
| content/settings.js | FormSubmit email and slider interval (2000 = two seconds) |
| images/ | Photos and credits |
| index.html | Homepage headings, About text, navigation and footer |
| style.css | Colours, fonts and layout |

## Add a package

1. In packages.js copy one complete block from its opening brace through its closing brace and comma. Paste it before the final ]; on a new line.
2. Give it a unique id such as spring-in-kashmir. Keep this id unchanged after publishing so existing links keep working. Change name, region, summary and the remaining fields. Use the same region spelling as existing packages.
3. Copy a photo into images and set image to the exact filename including the extension. Set caption to describe it. Photos may be reused.
4. Set destinations to the matching slugs from destinations.js, for example ["srinagar", "gulmarg"]. The guides will link back automatically.
5. In days write one quoted entry per day, separated by commas. Duration comes from the number of entries. Update stays to match. Set enabled to false to hide a tour or true to display it.
6. Save, refresh index.html and check the card, detail page and booking selection. Reorder blocks to reorder the cards.

## Add a destination or photo

Copy a complete destination block and use a unique slug. Add its slug to the relevant packages. For photos, copy a block in slides or galleryPhotos in photos.js. Keep at least one item in each list. Use plain text in quotes and keep the commas. Use lowercase letters, numbers and hyphens for ids and slugs.

## Email and publication

Leave ENQUIRY_EMAIL empty for copy and WhatsApp. To use FormSubmit, enter your business address in settings.js. It will be visible in the static files. Republish, send a test enquiry from the hosted page, activate via the email link and test delivery again.

Run **node check-content.cjs** from the project folder for an optional check with Node.js. Local edits are previews until you republish the website. Keep CNAME at the repository root for GitHub Pages. No changes to the application scripts are needed for routine content updates.

## Contact section
Edit COMPANY in content/settings.js to set the public address, email and phone. Leave any value empty to keep it blank. The separate ENQUIRY_EMAIL setting routes both booking and contact submissions.

Theme colours and visual overrides are in theme.css. Fonts and licenses are in fonts.

Set COMPANY.whatsapp in content/settings.js to the business number including country code, digits only. When blank, WhatsApp opens the contact picker.

## Travel planning sections
Edit content/planning.js for trip styles, seasonal suggestions, services, booking steps, FAQs and permissioned guest reviews. Link styles by package id and seasons by destination slug. Reviews stay hidden until populated. The finder uses enabled packages and their region, from and days fields. Styles for these sections live in planning.css.
After editing content, run node check-content.cjs and node build-seo.cjs before publishing. Edit package-template.cjs and destination-template.cjs for detail layouts. Update CNAME if the domain changes.
