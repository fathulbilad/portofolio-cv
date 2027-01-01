# Fathul Bilad — CV & Portfolio

A bilingual portfolio built with Next.js, React, and TypeScript. English is the default regardless of browser language; a visitor's explicit language choice is remembered. The homepage is a two-sided record with client work on Side A and links to the Playground and Cardio on Side B.

## Development

Use Node.js 20.9 or newer (Node.js 24 recommended).

```sh
bun install
bun run dev
```

Open http://localhost:3000. Before committing, run:

```sh
bun run lint
bun run typecheck
bun run build
```

## Browsing

The record opens on Side A immediately. Flip it using the disc, glasses, handwritten cue or footer. Reduced motion switches sides instantly. The header links directly to the Google Drive CV. The eight expandable tracks work without JavaScript. Edit their bilingual introductions in `lib/record-notes.ts`.

At widths of 900px and above, Certificates, Education and Contact open bottom drawers. The other sections open from the side. Below 900px, links go to standalone pages except for Certificates. The About section keeps the interactive desktop badge and static mobile badge.

## Off duty / Lab

`/lab` is the personal side of the site. Its five destinations are Life Lately,
Games, Music, Projects, and Odds & Ends. The desktop entrance leaves the left side open
around “off duty. / a little corner / of my own.” Hover and keyboard focus change
the palette and morph the black contour over 500ms. The shapes include soft ink for Life Lately,
angular cuts for Games, a long wave for Music, folded planes for Projects, and
uneven lobes for Odds & Ends. The halftone border uses translucent dotted strokes along the animated path.
Rapid hovers retarget the current shape; reduced motion changes shapes directly.
Selecting a destination opens its content through an ink wipe.
Games uses a large featured preview above a horizontally scrollable image-and-title
shelf, with Bloodborne, ULTRAKILL, Terraria, Darkest Dungeon 1,
Resident Evil 4 Remake, and Hollow Knight. Cards, previous/next
buttons, and Left/Right/Home/End keys update the preview with a 500ms crossfade.
The shelf supports native trackpad and touch scrolling. Reduced motion changes
the artwork and scroll position immediately. Each active game has a curated
650ms palette transition: smoky blue and bone for Bloodborne, oxblood and coral
for ULTRAKILL, forest green and sage for Terraria, charcoal and torch amber for
Darkest Dungeon, cold teal for Resident Evil 4 Remake, and twilight violet for
Hollow Knight. The entrance uses a softer
blue-grey Games palette. Source links accompany the official
screenshots; [game artwork credits](docs/lab-game-artwork.md) record their origins.

Music keeps its cobalt-blue, ivory, and pale-blue palette. Its black halftone
boundary slowly morphs only while the official Spotify controller reports active,
non-buffering playback. It settles back on pause, completion, close, record changes, or exit;
reduced motion and hidden tabs keep it still. This is a fixed eight-second contour
cycle that acts as playback feedback, independent of the song's beat or loudness.
The Record room layout places Music beneath the back-to-menu link, with a
floating black record island and faint grooves around the album. A smaller
left-hand React Bits Option Wheel browses all nine full albums. The selected
record's cover appears immediately; scrolling, dragging, or arrow keys update
it without opening a player. Click the cover or activate a wheel item with
Enter/Space to open its official Spotify embed beneath the cover. Browsing
another record closes the previous player. React Bits Animated Content provides
a 680ms upward wheel entrance, a 520ms cover reveal, and a 400ms player reveal.
Home/End navigation is supported. Reduced motion skips the pops and wheel
easing. The desktop/tablet Music room is not mounted on phones.

The Spotify player loads only when a record is opened; its cover loads when
selected. The cover is
served directly from Spotify without local caching, editing, tinting, or proxying.
The official iFrame API player stays visible, retains encrypted-media permission, and starts
music only through its own controls. Closing an album or leaving Music removes
the player. Interface sounds are suppressed while the player is open to avoid
overlapping music. No song files, custom snippets, audio capture, beat analysis,
or time-synchronized visuals are used. If the controller cannot load, a normal
Spotify iframe remains available and the boundary stays still. Playback availability is determined by Spotify.
See [Music sources and playback notes](docs/lab-music.md).

Projects uses the full-width sweep layout: a cyan heading area above a wide
black workspace, with one centered matte cyan [React Bits Folder](https://reactbits.dev/components/folder?tilt=1.05&size=1.8&speed=0.75)
on the black workspace. Its persistent ink path turns from the menu's vertical
boundary into the horizontal sweep over 850ms, then follows the same gentle
eight-second cycle used for Music playback. The edge and halftone dots move
together; the heading, folder, reader, and drag bounds stay still. The cycle
stops on exit, hidden tabs, or reduced motion. The project reader is centered
in the lower workspace, and Sound stays dark against the cyan header.
Click or press Enter/Space to open the folder; its
three ivory project pages fan out. Drag a page onto the desk, click it to read,
and drop it back over the folder to file it. Loose pages stay inside the black
workspace, including after resizing. File everything away returns all pages.
The reader uses a native non-modal dialog, restores focus to its page, and preserves
the project links. Escape first puts down a reader, then closes an open folder,
then returns to the Lab menu. The header Menu button always exits directly.
React Bits Animated Content reveals the reader, Sound Lab provides opt-in cues,
and reduced motion snaps the folder into position. This room mounts only on
desktop and tablet.

React Bits is the reference for Lab components, animation, and interface sounds.
The gallery uses the official [Fade Content](https://reactbits.dev/animations/fade-content)
component for captions and the [Carousel](https://reactbits.dev/components/carousel)
fade/selection pattern for the preview and shelf. Menu labels use broken marker
highlights in the same color as their left-hand background. Every pointer entry
or keyboard focus generates fresh irregular strokes with gaps; pointer movement
within a label keeps its pattern stable. Letters over a stroke use its contrasting
ink color, while uncovered portions remain ivory. React Bits
[Animated Content](https://reactbits.dev/animations/animated-content) reveals the
strokes with short staggered wipes; reduced motion shows them immediately.
This replaces the previous Tech Text glyph effect. Interface sounds
come from [Sound Lab](https://reactbits.dev/tools/sound-lab). Music uses
[Option Wheel](https://reactbits.dev/components/option-wheel) and
[Animated Content](https://reactbits.dev/animations/animated-content). Keep these references
and their source/license notes when extending the Lab.

Odds & Ends uses the pink Mind inbox layout, with five casual inner voices:
Thinker, Yapper, Memer, Schizofriends, and Larper. The conversations are read-only
exchanges with “me,” with no visitor composer, reply options, or chat service.
Starter copy lives in `oddVoices` in `lib/lab.ts`. Selecting a voice moves the
black speech-bubble tail toward its contact. The previous conversation exits over
160ms while each new bubble uses the vendored React Bits Animated Content
400ms pop, staggered by 85ms with the delay capped at 255ms for longer threads.
Each voice has thirteen starter messages in an independently scrollable,
keyboard-focusable log; the conversation header and close button stay in place.
Switching voices starts the new log at the top. The contact entrance and moving selection reference
[Animated List](https://reactbits.dev/components/animated-list), adapted to five
native keyboard-accessible buttons. Sound Lab provides the existing opt-in
selection cue. Close or the first Escape closes the thoughts and restores contact
focus; a second Escape returns to the menu. Reduced motion skips the pops,
stagger, selection spring, and shape morph. The room mounts only on desktop/tablet.

The CV's Playground link uses a short layered pink-and-black wipe
that covers the outgoing page and waits for the Lab and its font before revealing
it. Returning to the CV uses the same handoff; reduced motion uses a short opacity fade.
Escape and the Menu button return to the entrance. URL fragments support direct
links, refresh, and browser Back/Forward. Reduced motion skips the wipes and morphs.
The first menu mood is pink.
The desktop menu and detail views share one persistent ink path with matching curve
segments. Returning from any section morphs the solid fill and halftone edge
together, with visible movement continuing after the page wipe clears. Life
Lately also retains its existing slide to the right.

The homepage and standalone section headers link to the Playground at all widths.
Phones use the vertical Poster menu. Drag across the five labels to preview
their ink and colors, then tap a label to enter. Swipe horizontally or use the
arrows to browse each collection. Longer conversations scroll vertically.
On phones the record links open Spotify directly.

- `lib/lab.ts`: game and record picks, starter personal notes, colors, and project
  links. The selected games, Geese album, and Tinashe album were requested by the site owner;
  other starter content remains editable demonstration copy.
- `components/lab/`: interface, scoped styles, and the official vendored React
  Bits Tech Text, Fade Content, Animated Content, Option Wheel, Folder, and Sound Lab
  sources, with their license. Interface audio is opt-in on each visit. Music uses
  visible official Spotify embeds; commercial tracks are not hosted or autoplayed.
- `public/lab/`: original generated artwork and official game screenshots,
  optimized to WebP. Prompts and output paths for the original illustrations are
  recorded in [the artwork notes](docs/lab-artwork.md).

With a local preview running, check the Lab with:

```sh
node scripts/check-lab.mjs http://127.0.0.1:3105
node scripts/check-lab-motion.mjs http://127.0.0.1:3105
node scripts/check-music.mjs http://127.0.0.1:3105
node scripts/check-music-layout.mjs http://127.0.0.1:3105
node scripts/check-music-scroll.mjs http://127.0.0.1:3105
node scripts/check-odds.mjs http://127.0.0.1:3105
node scripts/check-lab-return.mjs http://127.0.0.1:3105
node scripts/check-projects.mjs http://127.0.0.1:3105
```

The check exercises palettes, animated contours, rapid hovering, matching label
highlights, fresh patterns on re-entry, stable patterns during pointer movement, menu contrast,
sections, selections, artwork loading, focus restoration, browser history,
opt-in sound, tablet layouts, mobile menu and pagination, reduced motion, and invalid URL
fragment recovery.
The motion check compares idle frame intervals with three rapid sweeps through
the menu at 2208 × 900 and a device pixel ratio of 2. Run it on a quiet machine
against a production build. Set `AGENT_BROWSER_EXECUTABLE_PATH` to a Chromium
headless shell to test software rendering.
The Projects check also samples a full sweep cycle for movement, contrast, stable
folder placement, visibility pausing, and reduced motion.
The focused Music check uses a test controller to exercise playback, pause,
buffering, completion, error recovery, hidden tabs, cleanup, reduced motion,
the full album selection, and a blocked-API iframe fallback without streaming audio.
The return check measures actual shape movement after the wipe clears for every
detail page, catching instant replacement even when the page wipe still works.

## CV content and assets

- `lib/portfolio.ts`: section copy, project metadata, side project descriptions, repository links, and certificate images.
- `lib/translations.ts`: existing bilingual client case studies, skills, and education.
- `components/portfolio/`: overview, shared section content, navigation, drawers, and certificate previews.
- `app/(main)/[section]/`: standalone section and detail routes.
- `lib/portfolio-paths.ts`: shared section and detail URL validation.
- `public/illustrations/`: reused illustrations and the matching Cardio illustration.
- `public/lanyard/`: the original Fathul/MII badge model and strap texture.
- `cvUrl` in `lib/portfolio.ts`: the shared Google Drive CV file. Every CV button opens this file directly in a new tab.

The site uses static CV content and does not depend on the Rick and Morty backend. Cardio descriptions cover the projects' curricula and workflows without implying that every exercise is complete.

## Drawer regression check

With `agent-browser` installed on your PATH and a production preview running, run:

```sh
node scripts/check-drawers.mjs http://127.0.0.1:3105
node scripts/check-welcome.mjs http://127.0.0.1:3105
node scripts/check-mobile-motion.mjs http://127.0.0.1:3105
```

This local-only check loads the overview, switches the browser offline, and verifies left/right and bottom drawers, nested details, Back/Forward, and keyboard focus. It also checks mobile navigation and the nested MCP certificate preview and PDF link. Drawer content must appear within 200ms while offline, so a new route request fails the check.

The homepage check tests the record flip, work entries, language switch and reduced motion. The mobile motion check covers section transitions, certificates and the static badge.
