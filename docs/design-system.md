# Design system

The rules behind the site's look. The values live in `src/styles/tokens.css`. To see everything in place, run the site and open `/design-preview/`.

Photographs supply the colour. Everything else comes from the logo: ivory paper, dark lettering and a little gold. Corners are square or nearly so. There are no shadows, gradients or entrance animations.

## Colour

Use the role, not the palette colour.

| Role | Colour | Use |
| --- | --- | --- |
| `--color-background` | Ivory `#FAF8F4` | Page background |
| `--color-surface` | Sand `#F0EBE1` | Alternate sections |
| `--color-text` | Ink `#262422` | Headings and body text |
| `--color-text-muted` | Stone `#5F5A52` | Captions, labels, secondary text |
| `--color-accent` | Logo gold `#B08D57` | Lines and ornament, never text |
| `--color-accent-strong` | Deep gold `#7A5C2E` | Buttons, links, focus outline |

Contrast ratios, where normal text needs 4.5 to 1:

| | On ivory | On sand |
| --- | --- | --- |
| Ink | 14.5 | 13.0 |
| Stone | 6.4 | 5.7 |
| Deep gold | 5.8 | 5.2 |
| Logo gold | 2.9, fails | 2.5, fails |

## Type

Marcellus for headings, Source Sans 3 for everything else, at weights 400 and 600 only. Both are self-hosted under the SIL Open Font License.

Sizes stay at the phone value up to 390px wide, then grow smoothly to the desktop value at 1280px.

| Token | Phone | Desktop | Use |
| --- | --- | --- | --- |
| `--text-h1` | 36px | 64px | Display heading, one per page |
| `--text-h2` | 28px | 40px | Section heading |
| `--text-h3` | 22px | 26px | Small heading |
| `--text-lead` | 19px | 22px | Introduction |
| `--text-body` | 17px | 18px | Body text |
| `--text-small` | 14px | 14px | Captions and labels |

Pick heading elements for the page outline. When the look should differ, add `.h1`, `.h2` or `.h3`.

## Spacing and layout

- Fixed steps run from `--space-2xs` (4px) to `--space-xl` (64px).
- Roles grow with the screen: `--page-margin` (20 to 40px), `--space-component` (24 to 48px, between items) and `--space-section` (64 to 120px, above and below a section).
- `.container` holds content up to 1248px. Add `.container--text` for reading text, up to 608px.
- `.section` adds the vertical space, and `.section--surface` adds the sand background.
- `.columns` is one column on phones and two from tablet width.
- `.prose` spaces the paragraphs and headings in running text.

Breakpoints are 640px (`40rem`) and 1024px (`64rem`). CSS cannot read variables inside `@media`, so write the `rem` value.

## Buttons and links

- `.button` is the primary style. Add `.button--secondary` or `.button--text` for the others. Aim for one primary button in a section.
- Use `<a>` to go somewhere and `<button>` to do something.
- Buttons are at least 48px tall.
- Links in text are always underlined. Deep gold is too close to ink for colour alone to mark a link.

## Logo

`src/assets/images/leknin-villa-logo.svg` is the approved logo, cleaned up from the supplied file: the background and tracing specks are gone, the margins are cropped, and it has two flat colours. Its gold is `#A7721C`, darker than the `#B08D57` token. Use the file as it is and do not recolour it.

Show it at least 72px tall. Below that, "Villa" is too small to read, so phones show the name in Marcellus instead.

The site icon is the logo's leaf on ivory, because the whole logo cannot be read at icon size. See [seo.md](seo.md).

## Header, footer and action bar

All of them change at 640px, so a screen has either the menu and the action bar or the full navigation, never both.

- **Header:** in the normal flow of the page, not sticky. The current page is underlined and marked `aria-current="page"`.
- **Phone menu:** a native `details` element. It opens in the page and pushes the content down, so it never hides what has keyboard focus. It does not close on Escape or a tap outside, which would need JavaScript.
- **Action bar:** fixed on phones. It reserves its own height at the end of the page. Its height is `--action-bar-height`.
- **Footer:** links that are `null` in `property.ts` do not appear.

## Photographs

Wrap each photograph in `figure.photo` with a `.photo__frame` inside. The markup is shown in `src/styles/components.css`.

| Class | Shape |
| --- | --- |
| `.photo--landscape` | 3:2 |
| `.photo--portrait` | 4:5 |
| `.photo--full` | Fills the screen's width: 4:5 on phones, 3:2 on tablets, 21:9 on desktops |
| none | The photograph's own proportions |

`.photo-pair` puts two side by side from tablet width. `.photo-pair--mixed` gives a landscape and a portrait the same height.

### The two stays

Both use the same type, colours and parts, but each has its own layout so that neither looks like a version of the other.

- **Villa:** wide photographs on ivory, opening with one across the full width of the screen.
- **Cabin:** tall photographs on sand, opening beside the words, to suit the building.
- **Home page:** both at night. The villa is wide and on the left; the cabin is tall and set in on the right.
- **Phones:** wide photographs fill the width, and small tall ones share a row.

`StayPhoto` cuts each photograph to its shape during the build. Facts are a plain list between gold lines, without icons.

### The gallery

- **Rhythm:** a wide and a tall photograph at equal height, changing sides from row to row, with full-width and staggered rows between them.
- **Cabin:** tall photographs only, on sand, as on the Stay page.
- **Phones:** wide photographs run to both edges. A tall one is set in from alternate sides, and small tall ones share a row.
- **Captions:** a few words naming the place. The alt text describes the picture.
- Enlargeable photographs zoom very slightly under the pointer, and show the usual outline with keyboard focus.

### The Tangalle page

- Set in type only, because no local photograph has a confirmed licence. The one photograph, at the end, is captioned as the property's garden.
- Each place is a row under a gold line: name and location first, then the text. From 640px they sit side by side, and from 1024px the group's heading has its own column.
- "Good to know" is in stone, for season, safety and etiquette.

### The Contact page

- One primary button, for WhatsApp. The phone number and the email address are large links in the text, each under its own heading and gold line. No icons and no cards.
- The Airbnb buttons are secondary, so that asking a question and booking a stay do not look alike.
- The location is the town's name in large type on sand, with a link to the Tangalle guide.

### The 404 page

A heading, one sentence, a primary button to the home page and a text button to the two stays. No photograph.

### The hosts

Two tall portraits side by side, cut to the same shape, each with a name below and a role in small stone text where there is one. They stay at 260px wide or less, because one original is small. The heading and the story come first on phones and tablets, and sit to their left from 1024px.

### The home page hero

- Text sits below the photograph, never on it, so the photograph needs no overlay and the text always reads clearly.
- The photograph takes the height the header and text leave free, so the heading and button share the first screen with it. If the hero text gets longer, raise `--others` in `HomeHero.astro`.
- There are three crops: 5:6 from the portrait photograph for phones, 3:2 for tablets and 2:1 for desktops. Each visitor downloads one.

## Motion

Colour fades on links and buttons, and a very slight zoom on photographs that are links. Visitors who ask for reduced motion get neither.

## The preview pages

`src/pages/design-preview.astro` is temporary. It is marked `noindex`, and nothing links to it. It is not in the sitemap. To remove it, delete that one file.

`src/pages/layout-preview.astro` does the same for the header, footer and action bar. The same rules apply.
