# Accessibility

I want everyone studying for MS-102 to be able to read and get around these notes, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. I checked the site against it myself, as described under [Latest Check](#-latest-check). No third party has audited it.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard and shows a clear focus outline. A **Skip to content** link comes first on every page. On narrower screens, the menu button reports whether the menu is open, **Esc** closes the menu and puts focus back on the button, and the links in a closed menu can't take focus. The floating **Home**, theme and **Back to top** buttons appear whenever they take focus. Wide tables, code blocks and diagrams that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys.
- **Screen readers:** each page declares its language and uses landmarks for the header, navigation, main content and footer. The main navigation, the **On this page** outline and the floating page shortcuts are labelled navigation regions, and the main navigation marks the page you're on. Icon-only buttons have text labels, and the theme button says which theme it will switch to. Headings follow in order without skipping levels, and a table, code block or diagram that scrolls sideways is announced as a named region.
- **Images and diagrams:** every image has alt text or is marked as decorative. Each diagram sits in a figure with a caption that sums up what it shows, and a screen reader announces that caption as the diagram's name.
- **Colour and contrast:** all text, including code highlighting, meets the WCAG AA contrast ratio of 4.5:1 in both the light and dark themes. Links in running text are underlined, and each callout has an emoji and a title as well as a colour, so colour is never the only signal. The site follows your operating system's light or dark setting until you choose one.
- **Motion:** if your device asks for reduced motion, animations, transitions and smooth scrolling are turned off.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways, and the main navigation folds into a menu button.
- **Print:** printing drops the header, navigation and footer and prints the notes on a white background.

## 🔍 Latest Check

**December 11, 2026.** This was the first full accessibility check of the site.

I checked all six pages (the home page, the four domain pages and the exam tips) in both themes with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules, at desktop width (1,280 pixels) and at 320 pixels, loading each page fresh in each theme: 24 page loads in all. On each one, I ran it with the page as loaded, scrolled down so the floating buttons show, and with the menu open where the screen is narrow enough to have one, after waiting for every diagram to finish drawing. I measured the text axe can't separately: the home page banner at widths from 320 to 1,600 pixels, table headers, the numbers in numbered steps, section numbers, page labels and badges, and the text inside diagrams. By hand, I also checked the keyboard: the order and visibility of focus, tabbing backwards from the top of a page, the menu, and scrolling wide content with the arrow keys.

It found these WCAG failures:

- **Contrast (1.4.3):** links and callout titles on tinted backgrounds, pills, the footer's Maintainer badge, the home page banner, the page labels above each title, and, in the dark theme, blue table headers, section numbers, the home page's weighting labels and badges, and diagram labels
- **Use of colour (1.4.1):** links in running text stood out by colour alone
- **Reflow (1.4.10):** every page scrolled sideways at 320 pixels
- **Keyboard (2.1.1):** tables and code blocks that scroll sideways couldn't take keyboard focus
- **Focus visible (2.4.7):** the floating buttons could take focus while hidden, and so could the links in the closed menu on narrow screens
- **Name, role and value (4.1.2), non-text content (1.1.1) and link purpose (2.4.4):** the menu button didn't say whether the menu was open, none of the diagrams had an accessible name, and the GitHub star link was named "★ on"

It also found best-practice issues: the home page had no main landmark, there was no skip link, some headings skipped levels, two table header cells were empty, and the navigation regions weren't labelled.

All of them were fixed. A re-check of the same pages, themes, widths and states found two scrolling regions on the Domain 3 page with the same name, which were fixed too. The final run found no violations, and every measured text now reaches at least 4.5:1, or 3:1 for large text.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is published,** so a later change could introduce a problem that stays until the next manual check.
- **Diagrams are drawn as images.** A screen reader gets each diagram's name from its caption, plus the explanation in the text around it, but it may not be able to follow the diagram's structure box by box.
- **Wide tables scroll sideways** on narrow screens rather than shrinking the text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **On this page is hidden on narrower screens.** Below 980 pixels wide, the outline beside the notes isn't shown, so you move through a page by its headings instead.
- **JavaScript is needed for navigation.** The header, menu, footer and page outline are added by a script. With JavaScript turned off, the notes can still be read, but those are missing and diagrams show as their text definitions.
- **English only.** The notes follow the English version of the exam and Microsoft's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/ms-102-study-notes/issues/new?template=ISSUE_TEMPLATE.md), choose **Site bug** (or **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: MS-102 Study Notes"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content suggestions. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/ms-102-study-notes/blob/main/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 11, 2026.*
