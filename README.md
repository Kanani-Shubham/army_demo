# Officer's Academy · Three website demos

## Open the collection

1. Extract the entire ZIP. Keep the HTML files and the assets folder together.
2. Open `index.html` in a current browser. Choose a design with **Open demo**.
3. For an interactive size comparison, open **Preview on phone, tablet and desktop**. Choose a design and a viewport width, then scroll inside the preview. Use **Open demo** for the full page.

The three pages also open independently. No build step, account, server, package installation or external font service is required. Open the extracted files in a browser rather than a ZIP viewer. Some mobile file managers block local scripts or media in their preview panes. If this happens, use a desktop browser or a private static web server with the same folder structure.

| Page | What to try |
| --- | --- |
| `demo-01-horizon.html` | Choose a program in the horizontal selector, explore training and switch between the four admissions steps. |
| `demo-02-academic-excellence.html` | Use Programs in the menu, open a directory entry, change the hero photograph or try the mobile contact bar. |
| `demo-03-officer-experience.html` | Open the orbit photos, swipe through courses, expand a program, follow the preparation journey and pick a gallery panel. Use the pause control on desktop to stop the ambient movement. |

The photo viewer supports swipes, previous and next controls, arrow keys and Escape. Select **Watch film** or **Play film** to start the silent parade clip with native controls. Motion is simplified on phones and respects the system reduced-motion setting.

## Enquiries

The call link uses +91 8679643130. The WhatsApp link uses +91 9458376581. Choosing a course enquiry selects the corresponding program. The form checks the student name, mobile number, program and consent. Parent or guardian name, email and message are optional.

**Continue to WhatsApp** transfers the entered details to WhatsApp in a prefilled URL. The visitor reviews the draft and taps Send. A draft does not reserve a seat. Use test data for demonstrations. WhatsApp requires a connection and calls require a suitable device or calling app. There is no form backend, database, analytics or local storage. The browser or WhatsApp may retain a URL in its own history.

## Files and deployment

- The HTML pages contain the page copy, navigation and inline icons. Each demo has its own stylesheet and script in `assets/css` and `assets/js`. Both folders also contain a shared file.
- `assets/images` contains the responsive WebP photos. `assets/videos` contains the short film. The provisional brand symbols are in `assets/icons`. Local font files and their licences are in `assets/fonts`.
- `compare.html` loads the real pages at different widths. All previews are interactive. The collection contains no screenshot assets.
- Review `CONTENT-VERIFICATION.md`, `MEDIA-SELECTION.md`, `TEST-REPORT.md` and `CREDITS.md` before publishing.

For a private review server, run `python -m http.server 8000 --bind 127.0.0.1` from this extracted folder and open [the local page](http://127.0.0.1:8000/). This step is optional.

After academy approval, copy the chosen demo to `index.html` in a new deployment folder alongside `assets/`. Keep the relative paths intact. Set the Open Graph image URL to its absolute address on the approved domain. Configure the static host to serve WebP, SVG, WOFF and MP4 with their normal content types and MP4 byte ranges. Keep the review materials private. Confirm the phone links, WhatsApp handoff and permissions before launch.
