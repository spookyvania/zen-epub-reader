# Zen EPUB Reader

A minimal, terminal-style EPUB and PDF reader in a single HTML file. No install, works offline.

**Use it:** https://spookyvania.github.io/zen-epub-reader/

Or download `Zen EPUB Reader.html` and double-click it.

- Open an `.epub` or `.pdf` with the button or by dragging it onto the window
- `≡` or `m` opens the menu: contents, text size, light/dark theme, library
- Pages fit the window: `←` `→`, space, mouse wheel, or a click turn the page
- `-` `+` change text size
- Jump around: click the title (or `c`) for the table of contents; click the page count (or `g`) to go to a page number, a percentage, or drag a slider. Books with printed page numbers (many scholarly editions) let you type the print page
- Footnotes and glosses appear with the page they belong to: in a band at the foot of the page, or (menu → notes → side) in a right-hand margin level with the line they gloss. Verse keeps its line numbers in the margin
- Books and reading positions are stored only in your own browser; nothing is uploaded

**PDFs** are shown page by page as printed, fitted to the window. Blank margins are trimmed so the text fills the screen, and scanned pages are redrawn as clean ink on the theme's paper (uneven lighting and yellowed paper drop out); both can be turned off under menu → page. `-` `+` zoom (`0` returns to the whole page); when zoomed in, turning first scrolls down the page. Dark mode inverts the page, so photos look like negatives. The PDF's bookmarks become the contents menu. Text can be selected and copied, unless the PDF is a scan without recognised text. Opened straight from disk, PDFs render a little more slowly, because the browser does not allow the background worker there.

DRM-protected books are not supported.

MIT licensed — fork it, change it, share it.

PDF support uses [pdf.js](https://github.com/mozilla/pdf.js) by Mozilla (Apache License 2.0), embedded unmodified in the HTML file. To update it, run `node tools/embed-pdfjs.mjs <unpacked pdfjs-dist package> "Zen EPUB Reader.html"`.
