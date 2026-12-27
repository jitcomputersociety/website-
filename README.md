<p align="center">
  <img src="assets/logo.webp" width="104" height="104" alt="Computer Society of India, JCMCSIIT">
</p>

<h1 align="center">CSI JCMCSIIT</h1>

<p align="center">
  <strong>Computer Society of India · Student Chapter</strong><br>
  John Cox Memorial CSI Institute of Technology<br>
  Thiruvananthapuram, Kerala
</p>

<p align="center">
  <a href="https://www.instagram.com/csofindia_jcmcsiit/">Chapter Instagram</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#update-chapter-content">Update content</a> ·
  <a href="#contribute">Contribute</a>
</p>

Students use the chapter website to find the next event, meet the committee and share what they’re building. To ask about membership or suggest a workshop, message [@csofindia_jcmcsiit](https://www.instagram.com/csofindia_jcmcsiit/).

## A closer look

The homepage turns a photograph of the John Cox entrance into a blue campus poster. A CSS mask follows the roofline, and an SVG filter colours the building. Only the two clouds move as you scroll. The gallery shows the original photograph in full colour.

- **Events** puts the nearest upcoming event first and keeps previous events in a chronological archive.
- **Student work** pairs project screenshots with contributor credits, technical notes and links to demos or repositories.
- **Gallery** opens photos in a keyboard-accessible viewer. Use the arrow keys to browse and Escape to close.
- **Membership** directs students to Instagram until the committee adds a registration form.

## Run locally

Download and extract the [source ZIP](https://github.com/jitcomputersociety/website-/archive/refs/heads/main.zip), or clone the repository.

```sh
git clone https://github.com/jitcomputersociety/website-.git csi-jcmcsiit
cd csi-jcmcsiit
```

Open **`index.html`** in a browser. All eight pages work offline. External links need an internet connection.

The site uses HTML, CSS and vanilla JavaScript. GSAP and ScrollTrigger are bundled in [`js/`](js/) for the clouds. There’s no installation, build step or development server. The animation respects the device’s reduced-motion setting.

## Update chapter content

Start with [`js/data.js`](js/data.js). Each row below names a property of the `chapter` object. Keep file paths relative to the project root and match filename capitalisation exactly.

| To update | Edit | What to include |
| --- | --- | --- |
| Membership | `registration` | Official form URL, or an empty string for Instagram enquiries |
| Events | `events` | Title, date, category, venue, description, poster path and optional registration URL |
| Student projects | `projects` | Title, description, contributors, technologies, image, notes and public URL |
| Committee | `team` | Name, role and optional portrait path |
| Photos | `gallery` | Image path in `src` and a descriptive `caption` |
| About page | `topics` | Pairs of topic names and short explanations |

### Publish an event

1. Save the approved poster in `assets/events/`. Create the folder if needed.
2. Add an object to the existing `events` array. Replace the placeholders below with verified details before committing.
3. Open `index.html` and `events.html`. Check the date, poster and registration link.

```js
{
  title: "Event title",
  date: "YYYY-MM-DD",
  category: "Event category",
  venue: "Confirmed venue",
  description: "What students will do and what they should bring.",
  poster: "assets/events/poster.webp",
  registration: ""
}
```

Use the **event date**, even if the announcement went out earlier. The site sorts events on page load. An event stays upcoming through the end of its scheduled day in India. Leave its registration field empty if there’s no sign-up link.

### Hand over to the next committee

- Update the committee announcement link in both [`index.html`](index.html) and [`team.html`](team.html) after elections.
- The homepage hides student work until a project is added. The gallery preview appears when there’s a photo beyond the campus shot.
- If you replace or crop the campus photo, adjust the `.print` polygon in [`css/style.css`](css/style.css) to match the new roofline. Cloud movement is controlled in [`js/script.js`](js/script.js).

## Contribute

**Submitting a student project?** Send the committee a title, a short description, contributor names, a public demo or repository link, and a screenshot you have permission to share.

**Changing the website?** Create a branch from `main`, make your edits and open a pull request. Include desktop and phone screenshots for layout changes. Check the mobile menu, keyboard navigation, links and any updated content before requesting review.

For static hosting, publish the repository root with `index.html`, the other seven HTML pages and the `assets/`, `css/` and `js/` folders together.

---

Website development by [Shijo Sylan](https://github.com/shijo-hex) for [CSI JCMCSIIT](https://github.com/jitcomputersociety).
