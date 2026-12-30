<p align="center">
  <img src="assets/logo.webp" width="130" alt="CSI JCMCSIIT Logo">
</p>

<h1 align="center">CSI JCMCSIIT</h1>

<p align="center">
  <strong>Computer Society of India — Student Chapter</strong><br>
  John Cox Memorial CSI Institute of Technology<br>
  Thiruvananthapuram, Kerala, India
</p>

<p align="center">
  <a href="https://csijit.in/">
    <img src="https://img.shields.io/badge/Website-csijit.in-1556BC?style=for-the-badge&logo=googlechrome&logoColor=white">
  </a>
  <a href="https://www.instagram.com/csofindia_jcmcsiit/">
    <img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white">
  </a>
  <a href="https://www.jcmcsiit.ac.in/">
    <img src="https://img.shields.io/badge/College-Website-10264A?style=for-the-badge">
  </a>
</p>

---

## About Us

The **Computer Society of India (CSI) Student Chapter** at John Cox Memorial CSI Institute of Technology provides a platform for students to explore emerging technologies, collaborate on projects and develop technical and professional skills.

The chapter brings together students passionate about computing through technical talks, workshops, competitions and collaborative learning opportunities.

<p align="center">
  <img src="assets/campus.webp" width="100%" alt="John Cox Memorial CSI Institute of Technology Campus">
</p>

## Official Website

**🌐 [www.csijit.in](https://csijit.in/)**

The official website serves as a central platform for chapter activities, announcements, events and membership updates.

| Section | Description |
| --- | --- |
| [About](https://csijit.in/#about) | Learn about the chapter and its objectives |
| [Events](https://csijit.in/#events) | Upcoming announcements and past events |
| [Gallery](https://csijit.in/#gallery) | Photographs and highlights from chapter activities |
| [ExeCom](https://csijit.in/#team) | Executive Committee 2026–27 |
| [Membership](https://csijit.in/#join) | Membership availability and updates |
| [Contact](https://csijit.in/#contact) | Official communication channels |

## Website Features

- Responsive desktop, tablet and mobile layouts
- Interactive campus photography
- Smooth scrolling and entrance animations
- Event announcements and poster previews
- Executive Committee directory
- Interactive image gallery
- Keyboard-accessible image viewer
- Membership status and updates
- Reduced-motion accessibility support

## Technology Stack

<p>
  <img src="https://skillicons.dev/icons?i=html,css,js,git,github,cloudflare" alt="Technology stack">
</p>

| Technology | Purpose |
| --- | --- |
| HTML5 | Website structure and semantic content |
| CSS3 | Responsive layouts, styling and animations |
| JavaScript | Interactive components and content rendering |
| Git | Version control |
| GitHub | Source code management and collaboration |
| Cloudflare | Hosting infrastructure |

The website is built using vanilla HTML, CSS and JavaScript with locally stored assets and fonts. No frontend framework or build process is required.

## Repository Structure

```text
website-
├── assets/
│   ├── events/             # Event posters and photographs
│   ├── fonts/              # Website fonts and licences
│   ├── team/               # Executive committee portraits
│   ├── campus.webp         # College campus photograph
│   ├── college-crest.webp  # College emblem
│   └── logo.webp           # CSI chapter logo
├── css/
│   └── style.css           # Website styling
├── js/
│   ├── data.js             # Chapter content
│   └── script.js           # Website interactions
├── index.html              # Main website
└── README.md               # Repository documentation
```

## Content Management

Chapter coordinators can maintain the website through the following files.

| Content | File |
| --- | --- |
| Event archive | [js/data.js](js/data.js) |
| Executive committee | [js/data.js](js/data.js) |
| Upcoming announcements | [index.html](index.html) |
| Membership status | [index.html](index.html) |
| Website appearance | [css/style.css](css/style.css) |
| Animations and interactions | [js/script.js](js/script.js) |

### Adding a Past Event

Upload the approved event poster to `assets/events/` and add its details to the `events` array in `js/data.js`.

```javascript
{
  title: "Event Title",
  date: "YYYY-MM-DD",
  category: "Technical Workshop",
  venue: "Event Venue",
  description: "Brief description of the event.",
  poster: "assets/events/event-name.webp"
}
```

Upcoming event announcements are managed separately in `index.html`.

### Updating Executive Committee Members

Upload the approved photograph to `assets/team/` and update the `team` array in `js/data.js`.

```javascript
{
  name: "Member Name",
  role: "Designation",
  photo: "assets/team/member-name.webp",
  leadership: false
}
```

Set `leadership` to `true` for Leadership Team members and `false` for Chapter Heads and Coordinators.

## Contributing

Contributions from chapter members are welcome.

1. Create a new branch from `main`.
2. Make the required changes.
3. Verify functionality across desktop and mobile devices.
4. Commit changes with a meaningful description.
5. Open a pull request for review.

All published photographs, announcements and committee details should be approved by the chapter.

## Connect With Us

- **Website:** [csijit.in](https://csijit.in/)
- **Instagram:** [@csofindia_jcmcsiit](https://www.instagram.com/csofindia_jcmcsiit/)
- **GitHub:** [@jitcomputersociety](https://github.com/jitcomputersociety)
- **Institution:** [John Cox Memorial CSI Institute of Technology](https://www.jcmcsiit.ac.in/)

## Design & Development

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/shijo-hex">
        <img src="https://github.com/shijo-hex.png" width="90" alt="Shijo Sylan">
        <br>
        <strong>Shijo Sylan</strong>
      </a>
      <br>
      Website Design & Development
      <br><br>
      <a href="https://github.com/shijo-hex">GitHub</a> ·
      <a href="https://www.linkedin.com/in/shijo-sylan/">LinkedIn</a> ·
      <a href="https://shijo.me/">Portfolio</a>
    </td>
  </tr>
</table>

---

<p align="center">
  <img src="assets/logo.webp" width="55" alt="CSI Logo">
</p>

<p align="center">
  <strong>Computer Society of India</strong><br>
  CSI JCMCSIIT Student Chapter<br><br>
  © 2026 CSI JCMCSIIT. All Rights Reserved.
</p>

## Publishing and editing chapter content

Keep the root `_headers` file alongside `index.html` when deploying Cloudflare static assets. A Worker that generates responses in code must set equivalent headers directly. Opening the HTML offline does not apply HTTP response headers.

Treat `js/data.js` as trusted executable source. Only accept reviewed changes. Enter speaker information as a list of objects with plain-text name and role fields. Use relative image paths under assets and HTTPS links to Instagram for reels or LinkedIn for the chapter profile.

The browser policy allows local scripts, styles, fonts and images. It disables framing, form submissions and script-initiated network connections. Check integration requirements before adding analytics, API requests or embedded media.
