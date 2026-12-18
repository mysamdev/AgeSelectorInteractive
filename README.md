# AgeSelectorInteractive

Reusable, dependency-free **Web Component** for selecting ages 2–22 on a vertical column. A boy or girl SVG character grows smoothly as age increases.

**Version:** 1.7.0 · **Language:** JavaScript ES modules + Shadow DOM · **Dependencies:** none

## Quick start

Serve the repository over HTTP (ES modules don't reliably work from file://):

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

Or run with Docker:

```bash
docker compose up -d --build
```

## Embed in any web project

Copy the entire `src/` directory, keeping the files together, into the destination project, for example `public/vendor/age-selector/`. Load it from a module script:

```html
<script type="module" src="/vendor/age-selector/age-selector.js"></script>
<age-selector-interactive age="8" gender="girl"></age-selector-interactive>
```

The component uses **Shadow DOM** to isolate its CSS and internal nodes. Multiple independent instances are supported.

## React or Next.js

Load the ES module on the **client only**; configure the tag via standard HTML attributes or its `age` and `gender` JS properties. Listen to the native `agechange` CustomEvent with `addEventListener`. For Next.js, ensure browser-only registration before rendering the custom element and place the module under an accessible client URL or bundle it through the application.

## Web Component API

| Interface | Details |
| --- | --- |
| HTML tag | `<age-selector-interactive>` |
| `age` attribute/property | Integer, clamped to 2–22 (default 10) |
| `gender` attribute/property | `"boy"` or `"girl"` (default boy) |
| `compact` attribute | Reduced outer spacing |
| `.setAge(number)` | Programmatic age update |
| `.setGender("girl")` | Programmatic avatar switch |
| `.getValue()` | `{ age, gender, phase }` |
| `agechange` event | Bubbles, composed, with `event.detail = {age,gender,phase}` |

Example:

```js
const picker = document.querySelector('age-selector-interactive');
picker.setAge(14);
picker.setGender('girl');
picker.addEventListener('agechange', event => {
  console.log(event.detail);
});
```

### Theme tokens

Override on the HTML element or an ancestor:

```css
age-selector-interactive {
  --asi-accent: #14b8a6;
  --asi-bg: #111827;
  --asi-surface: #1f2937;
  --asi-text: #ffffff;
  --asi-muted: #cbd5e1;
}
```

Shadow parts available: `heading`, `scene`, `person`, `wheel`, `summary` (via `::part`).

## Structure

```text
src/
  age-selector.js     # public custom element, state, events, behavior
  avatar.js           # dependency-free SVG boy/girl illustration
  styles.js           # encapsulated component styling
index.html            # working example / demo
Dockerfile
compose.yaml
README.md
```

## Accessibility and safety

RTL Persian UI, reduced-motion support, keyboard input, touch input, accessible age labels. No external API or personal data persistence. **Character scaling is illustrative only, not a medical growth or actual height estimate.** This component accepts no external HTML content.

## Version history

- **v1.1.0** — Extract reusable Shadow DOM component, theme API, public methods/events.
- **v1.0.0** — Initial standalone page.

License: No license file is included; add a license before reusing this repository outside environments you own.

## Development updates
- v1.3.0: normalized wheel and drag lifecycle.
- v1.4.0: left-side glass ruler and endpoint padding.
- v1.5.0: detailed SVG gradients and age-dependent accessories.
- v1.6.0: age-aware avatar integration and version getter.
- v1.7.0: documentation and manual verification checklist.

## Manual verification
- Select ages 2 and 22 using Home/End, wheel and drag.
- Switch both avatars and check the growth transition.
- Open examples/multiple-instances.html and verify independent state.
- Check reduced motion and narrow mobile layout.

The checklist is not a record of executed browser tests. SVG assets are illustrative, not the high-fidelity 3D mockup assets.
