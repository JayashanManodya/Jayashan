# Redesign my portfolio website

Redesign my existing portfolio (live at https://jayashan.vercel.app/), which is the project open here, so it looks and works exactly like the approved design in the `portfolio-redesign` folder. The design is final. Do not add, remove, reword or restyle anything.

## The folder
- `design/1-full-page.png`: the whole page. This decides how it looks.
- `design/2-project-cards-scrolling.png`: how the project cards stack while scrolling.
- `design/3-experience-mouse-hover.png`: how Experience looks without and with the mouse.
- `sample/index.html`: a working page with the exact sizes, colours, phone layout, scrolling and hover. This decides how it behaves. Open it in a browser and use its CSS and logic as your base.
- `content.json`: all the text, links, colours and image paths. Use this text word for word.
- `assets/`: my photo, project pictures, tool logos, icons, drawings and fonts.

If they disagree: the images win for looks, the sample wins for behaviour and small screens, and `content.json` wins for words.

## Before you change anything
1. Read the project: framework, folders, styling, how it builds, and what the current page includes.
2. Run `git status`. If I have uncommitted work, stop and tell me. Otherwise make a new branch called `redesign`.
3. Tell me your plan in a few lines, then carry on.

## Build
- Keep the framework, package manager and hosting setup the project already has. Write normal components in its own style; do not paste the sample in as one file or load it in an iframe.
- Keep the text in one data file, so I can edit it easily.
- Copy the pictures and fonts into the project's usual public/assets folder and load the fonts from there. Make web-sized versions of the large PNGs.
- Keep what visitors do not see but the site needs: analytics, page title and description, social preview, favicon, environment variables, API routes and other pages. Update the title and description to say AI Engineer Intern.
- If the current site has a visible feature that is not in the design (for example a contact form or chatbot), do not show it on the new page, keep its code, and list it for me at the end.
- Remove old homepage components and styles only when nothing else uses them.

## Page order
Menu, hero, tool logos, What I do, Some of my projects, Experience, What I work with, Writing and Certificates, contact, footer.

## Details that must be right
**Look:** white page, a thin 1120px frame with small black corner marks, SUSE for headings, Geist for text, Noto Sans Sinhala for the Sinhala line in the footer. Headings fade from grey to black as in the image.

**Tool logos:** each coloured logo sits beside its name, all in one row on desktop.

**Projects:** ten cards in the order of `content.json`, WikiMind first.
- Each card sticks below the menu while the next one slides over it, leaving the earlier project names visible.
- On short screens and phones the oldest names share one position so the open card always fits. This is the `lay()` function in the sample. Keep that logic.
- Clicking a card's name goes to that card.
- No parent of the cards may have `overflow: hidden`, `auto` or `scroll`, because that stops the sticking.
- Multi-agent RAG has no picture. Use the small chat drawing from the sample.
- BookLink, InkSpire and Room comfort control are the short list under the cards.

**Experience:** without the mouse, all text is black.
- With the mouse on an item, it grows into a soft coloured card, the company name appears large in its colour, and more details open. It closes when the mouse leaves.
- Only one item is open at a time. Scrolling under a still mouse must not open anything. Keep the sample's 90ms wait, so items do not flash open when the mouse only passes over them.
- It also opens with the keyboard (Tab), and with a tap on phones.

**For everyone:** visible keyboard focus, alt text on pictures, and no movement when the visitor has reduced motion turned on.

## Check your work
1. Run the build, and lint and tests if the project has them. Fix what you broke.
2. Run the site and, if you have a browser tool, take screenshots at 1440x900, 1366x660 and 390x760. Compare them with the design images and the sample, and fix the differences. If you have no browser tool, say so; do not say you checked.
3. Check: no sideways scrolling, no missing pictures, no console errors, all ten cards stack, all four Experience items open and close, and every link works.

## Finish
Do not push, deploy or merge. Give me the local address, a short list of what changed, anything you could not match, and anything from the old site that is no longer shown.
