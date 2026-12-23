# Accessibility audit

Phase 11, 23 December 2026, against [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. What was found before the fixes is in [phase-11-initial-audit.md](phase-11-initial-audit.md).

**Result:** no known AA failure remains. This is not a claim of full conformance: no one has yet used the site with a real screen reader, and only Chrome was tested.

## Findings

| Finding | WCAG | Severity | Status |
| --- | --- | --- | --- |
| Stay page wider than the screen on a 390px phone with text at 200% | 1.4.4 | Medium | Fixed, verified locally |
| Missing pages were empty, with no title or way back | 2.4.2 | Medium | Fixed: the site has a 404 page |
| Gallery links did not say that they open a larger photograph | 2.4.4 | Low | Fixed. Screen readers now hear "larger photograph" after the description |
| A few links under 44px, all above the 24px that AA requires | 2.5.8 | Low | Fixed, except links inside sentences, which the rule exempts |
| An enlarged photograph is a plain image file, so its page has no heading or description of its own | None failed | Low | Accepted. The link describes it, and Back returns to the same place |
| Text at 200% on a 320px phone makes Home, Stay and Tangalle 4 to 45px too wide | Beyond AA, which tests the two separately | Low | Accepted |

## Automated results

axe-core 4.14.1 with the WCAG 2.0, 2.1 and 2.2 A and AA rules and its best practices, in Chrome 159. **No violations** on the five public pages and the 404 page at 320, 375, 390, 768, 1024 and 1440px, with the phone menu open, and again with text at 200% at 390 and 1280px.

Lighthouse 13.9.1 gave accessibility 100 on all five pages.

## Keyboard

Real Tab, Enter, Space and Escape presses at 390 and 1440px, on every page.

| Check | Result |
| --- | --- |
| Every control reachable, in the order it is read | Passed: 16 to 45 stops on a page |
| Visible outline on every stop | Passed: 2px deep gold, 3px away from the control |
| Nothing focused while hidden, off screen or under the phone action bar | Passed |
| Skip link | First stop. Focus continues in the main content |
| Phone menu | Opens with Enter and closes with Space or Enter. Closed links cannot be reached |
| Escape | Does not close the menu. It is a disclosure in the page, not a dialog, so none is required, and adding it would need JavaScript |
| Gallery | Enter opens the larger photograph. Back returns to the same scroll position and the same link. There is no dialog, so no trap |

## Structure for screen readers

Reviewed in the HTML, with axe and by reading each link's name as it took focus. Not by listening.

- One `h1` on each page and no skipped levels. One `main`, one header, one footer, and named navigation areas.
- Every link has a name that makes sense by itself. Links that open a new tab say so.
- Every photograph has a description of what it shows, without repeated keywords. The header logo has an empty description because its link already has a name.
- The check-in table has a caption and row and column headers. The site has no forms.

## Colour contrast

Measured on the combinations the site uses. Normal text needs 4.5 to 1. Large text and controls need 3 to 1.

| Combination | On ivory | On sand |
| --- | --- | --- |
| Ink: headings, text, footer links | 14.5 | 13.0 |
| Stone: captions, labels, footer text | 6.4 | 5.7 |
| Deep gold: links, button outlines, focus outline | 5.8 | 5.2 |
| Ivory text on deep gold buttons, including the action bar | 5.8 | not used |
| Logo gold: thin lines only | 2.9 | 2.5 |

Logo gold never carries text or marks a control, so no minimum applies. No colour was changed. No text sits on a photograph.

## Touch targets

Buttons, menus, the action bar, footer links and gallery links are at least 44px each way. The exceptions are links inside sentences, such as "WhatsApp" at the end of the Stay page.

## Screen sizes, zoom and spacing

| Test | Result |
| --- | --- |
| 320, 375, 390, 768, 1024 and 1440px | No sideways scrolling, nothing lost |
| 400% zoom, as a 320 by 256px window | Passed. The action bar takes 65 of the 256px and covers no focused control |
| Text at 200%, at 390 and 1280px | Passed after the fix |
| WCAG text spacing (1.4.12), at 390 and 1280px | Passed |
| A phone on its side, 844 by 390px | Passed |

## Motion

With reduced motion requested, no element has a transition or animation. Without it there are only colour fades and a slight zoom under the pointer. Nothing flashes, and no information depends on movement.

## Still to do

- Listen to the site with VoiceOver on an iPhone and TalkBack or NVDA. **Not done:** it needs a person and a device.
- Look at the site in Safari and Firefox, including an enlarged gallery photograph.
- Run the five pages through the [W3C HTML validator](https://validator.w3.org/nu/). **Not done:** the service was down on the day of the audit.
