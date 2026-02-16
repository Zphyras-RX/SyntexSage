# Private Biography Website

A simple personal biography site with a lock screen.

## Privacy behavior

- The content is hidden behind a passphrase gate.
- A `noindex, nofollow` robots meta tag is included.
- Access state is stored only in `sessionStorage`.

> ⚠️ Note: This is lightweight client-side privacy, not strong server-side security.

## Customize

1. Edit your personal details in `index.html`.
2. Change `PASSPHRASE` in `script.js`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
