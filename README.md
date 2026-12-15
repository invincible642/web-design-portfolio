# Louis Lu | Web Design Portfolio

[View the portfolio on NYU i6](https://i6.cims.nyu.edu/~yl13646/portfolio/) · [Source on GitHub](https://github.com/invincible642/web-design-portfolio)

A single-page portfolio of three projects from NYU’s Fall 2026 Web Design course. It pairs each finished website with a short account of a design decision. An illustrated yellow computer, a matching smiley, and a tennis racket give the page its own identity.

## Getting Started

1. Extract the submission ZIP and open the `portfolio` folder, or clone the [GitHub repository](https://github.com/invincible642/web-design-portfolio) and open its root folder.
2. Open `index.html` in Chrome, Safari, or Firefox. The page uses relative paths, so keep the folders together.
3. Choose **Explore my work**. Open **Design notes** on any project to see its process and related pages. Use the grid and list buttons to change how the work is displayed.

The site has no build step or package dependencies. Images, fonts, styles, and scripts are local. The links to previously published projects require a network connection. The email link uses your default mail application.

### Full feature list

- **Single-page navigation.** Work, About, Contact, a keyboard skip link, and Back to top lead to named sections.
- **Three projects.** The primary links open the jQuery edition of Fellowship Atlas, the SaveEarth campaign, and the personal site.
- **Design notes.** Native HTML disclosure controls explain the projects and link to the original Figma layouts, the responsive Atlas, an ocean pollution article, and a résumé layout.
- **Grid and list views.** JavaScript changes a single CSS class and updates the selected button. Open notes remain open. On small screens the list omits thumbnails.
- **Responsive layout.** CSS Grid handles the main composition. Flexbox aligns navigation and controls. Fluid type and two main breakpoints adapt the layout to phones, tablets, and desktops.
- **Contact.** The email address works as a mail link. Where the clipboard API is available, a copy button announces success or selects the address for manual copying.
- **Accessibility.** Heading levels, text alternatives, focus indicators, keyboard access, and a reduced-motion setting support different ways of browsing. Links and project notes work without JavaScript.

## File guide

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure, project descriptions, links, and contact information |
| `css/style.css` | Color, typography, layout, responsive rules, and interaction styles |
| `js/portfolio.js` | Layout buttons and email copy behavior |
| `images/` | Computer, smiley, tennis artwork, and two previous project images |
| `fonts/` | Montserrat Bold and the SIL Open Font License |
| `FEATURES.md` | Component checklist and browser checks |
| `PROMPT_LOG.md` | Original project request and implementation summary |

## Updating and publishing

Edit the corresponding article in `index.html` to change a project. For an additional project, copy an article, update its links and image description, and adjust the count in the section heading. Keep the checklist and prompt log current when adding features.

The public site uses `index.html`, `css/`, `js/`, `images/`, and `fonts/` in `public_html/portfolio/` on i6. Keep the Markdown documentation with the complete source archive. The earlier websites live in separate folders.

## Credits

- Portfolio for Louis Lu, NYU Web Design, Fall 2026. Developed with Codex using the project brief recorded in [the prompt log](PROMPT_LOG.md).
- The computer, smiley, and tennis artwork are original SVG illustrations made for this portfolio.
- The landscape comes from [Fellowship Atlas](https://i6.cims.nyu.edu/~yl13646/interest/). The whale shark photograph is reused from the [SaveEarth](https://i6.cims.nyu.edu/~yl13646/cause/) class project. The original photographer was not identified in the project files.
- Montserrat Bold by the Montserrat Project Authors is distributed under the [SIL Open Font License 1.1](fonts/LICENSE).
