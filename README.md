# XOTEC Marketing

Responsive static website for XOTEC Marketing, with German and English versions, automatic browser-language detection, a persistent DE/EN switch, project enquiries, service packages, and local portfolio videos.

## Development

No dependencies or build step are needed. From the repository directory, run:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ in a browser. The site's root contains index.html and all assets, so a static web host can serve it directly.

- The enquiry form posts JSON to `/api/kontakt`, a small mail service on the web server (not part of this repository). If sending fails, it falls back to a prepared mailto message.
- When changing main.js or styles.css, raise its `?v=` number in index.html and index-en.html so that browsers load the new file.
- The portfolio contains illustrative XOTEC test projects; the videos are web-optimised exports.
- Before going live, review final legal/privacy disclosures and configure the intended hosting provider. DNS and the Mailcow service are independent of this repository.
- No payment services, credentials or third-party tracking are included.
