# NyayaSetu slides

Browser slides for the community project. They need Node.js, but no packages and no internet.

```bash
cd presentation
npm start
```

Open http://localhost:5180. Press `Ctrl+C` in the terminal to stop.

For the live demo, also run `npm run dev` in the main project folder, in a second terminal.

## Keys

| Key | Action |
| --- | --- |
| Right arrow, Space or click | Next |
| Left arrow | Back |
| Home, End | First, last |
| F | Full screen |
| O | Overview. Use the arrows and Enter, or click a slide |
| P | Presenter window with notes, next slide and timer |
| Esc | Close the overview or a screenshot |

Page Up and Page Down also work, because many slide remotes send those keys. The timer starts when you leave the first slide.

If P does nothing, allow pop-ups for localhost:5180.

## PDF backup

In Chrome or Edge, press `Ctrl+P` (`Cmd+P` on a Mac), choose "Save as PDF", and check that it shows 10 pages. If the colours are missing, turn on "Background graphics".

## Logos

Add these files, then refresh the page. Without them, the title slide uses text only.

- `assets/college-logo.png`
- `assets/vtu-logo.png`

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `deck.js` | The slides |
| `presenter.html`, `presenter.css`, `presenter.js` | The presenter window |
| `notes.js` | Speaker notes and time for each slide |
| `VIVA_QUESTIONS.md` | 15 likely questions with answers |
| `assets/screenshots/` | Real screenshots, taken with a temporary database and made-up requests |

## Sources for slide 3

- NALSA: https://nalsa.gov.in/
- Tele-Law: https://www.tele-law.in/
- Nyaaya: https://nyaaya.org/about/
- Government's Nyaya Setu: news report at https://www.freepressjournal.in/india/nyaya-setu-launched-by-indian-govt-on-whatsapp-legal-aid-tele-law-now-a-message-away-know-what-it-is-how-to-use
- Official press release on Nyaya Setu: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246380 (seen only as a search result, because the page blocked automated reading; open it yourself before the viva)
