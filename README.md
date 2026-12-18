# AgeSelectorInteractive

Interactive age selector (2–22) with a vertical scrolling ruler and smoothly growing illustrated SVG characters (boy/girl).

## Features
- Vertical ages from 22 (top) to 2 (bottom); higher age grows the character.
- Boy/girl selector, Persian RTL interface, responsive layout.
- Touch, pointer wheel, click, and keyboard (arrows, Home, End, PageUp/PageDown).
- Accessible labels, focus indicators, reduced-motion support.
- Zero external dependencies. Runs as static HTML.

## Run locally
Open `index.html` in a browser, or use:
```bash
python3 -m http.server 8080
```
Then visit http://localhost:8080

## Docker
```bash
docker compose up -d --build
```
Visit http://localhost:8080

## JavaScript API
```js
AgeSelectorInteractive.getAge();
AgeSelectorInteractive.getGender();
AgeSelectorInteractive.setAge(14);
AgeSelectorInteractive.setGender('girl');
document.addEventListener('agechange', e => console.log(e.detail));
// detail: { age, gender, phase }
```

## Limitations
Height/character growth is illustrative only, not a medical growth prediction. For production integration, scope component CSS and extract state to your framework.

## Changelog
### v1.0.0 (2026-12-18)
Initial vertical age wheel, interactive boy/girl SVG growth animation, API, and Docker setup.
