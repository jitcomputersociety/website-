# CSI JCMCSIIT student chapter

Extract the entire folder, then open index.html in a browser. No server, installation, network connection or build step is needed to read the site. Instagram, registration and project links open external websites and require a connection.

## Updating the chapter

Open js/data.js in a UTF-8 text editor. Each list contains JavaScript objects separated by commas. Keep the square brackets and quote text values. Use relative paths from the website root, such as assets/events/poster.webp. Only publish approved content and photographs.

- Set registration to the official application URL to replace the Instagram membership enquiry.
- Add events with title, date, category, venue, description, poster and optional registration. Use YYYY-MM-DD for the event date. Events remain upcoming through the end of that day in Kerala. The earliest upcoming event gets the homepage poster. Past events appear under Events.
- Add projects with title, description, contributors (array of names), technologies (array), image, notes and url. The homepage adds Student work when the list has entries. The project page always includes submission instructions.
- Add team members with name, role and optional photo. The current committee announcement is linked from index.html and team.html. Update both after elections.
- Add gallery entries with src and caption. The campus photograph stays on the gallery page. Other images activate the homepage gallery preview.
- Edit topics to update the expandable topics on About. The remaining copy, navigation and footer are in the eight HTML pages.

## Before publishing

Test pages on a phone and desktop. Check each external destination, ensure text and photo permissions are current and open the browser console for errors. Upload the extracted folder contents to the root of a static host, preserving paths. Keep the editable source with the next committee.

The separate CSI-Clouds.html file is a self-contained preview of this release. Edits to the source folder do not automatically change that snapshot. The original WebP files are unchanged. The campus remains at its original position and scale. Only the clouds animate as you scroll.

The homepage uses custom SVG lettering, a CSS polygon matching the supplied roofline and a blue SVG colour filter. Keep the original image dimensions and crop when replacing it or redraw the polygon in css/style.css. Gallery shows the original colours. Edit the three activity disclosures in index.html.

GSAP and ScrollTrigger 3.13.0 are bundled locally under js/ with their license headers intact. Edit the sky timeline in js/script.js for cloud travel. Reduced motion disables cloud motion.
