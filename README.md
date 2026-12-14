# Special Design

![JavaScript](https://img.shields.io/badge/JavaScript-263447?style=flat&logo=javascript&logoColor=F7DF1E)
![HTML](https://img.shields.io/badge/HTML-263447?style=flat&logo=html5&logoColor=FF8666)
![CSS](https://img.shields.io/badge/CSS-263447?style=flat&logo=css&logoColor=BD9FFF)
![Local storage](https://img.shields.io/badge/Local_storage-315064?style=flat)

Open the site in two tabs and change the accent color in one. The other tab follows along. This was my way of exploring how much a page can do with browser APIs and a few JavaScript modules.

[View the demo](https://js-single-page.netlify.app/)

## Run locally

Serve this folder over HTTP so the browser can load the JavaScript modules.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in a modern browser. No build tools or packages are required.

## Try the interactions

- Open the gear to set the accent color, background rotation and section shortcuts. Changes persist across reloads and sync between tabs. Reset clears only this template's settings.
- Jump to a section from the menu or side dots. The active link follows the viewport and the skill bars animate on entry.
- Open a photo, then use the arrow keys, swipe or press Previous and Next. Escape returns focus to the thumbnail.
- Enter a sample message to download a local text draft. The demo has no email backend.

The entry point is `main.js`. Preferences, the gallery viewer and draft handling live in `js/`. The slideshow pauses in hidden tabs and respects the system's reduced-motion preference.
