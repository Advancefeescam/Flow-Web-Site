# Flow Web Site

Public product website for [Flow Web](https://github.com/Advancefeescam/Flow-Web), an independent web port of Flow Desktop.

Based on the original [Flow Website](https://github.com/Flow-Tube/Flow-Website/tree/56ee4813d708a2e8b2c01a4711c51de6196cb67f) by A-EDev and contributors. Retains the upstream design system, layout components, typography and section animations. The original source and this adaptation are GPL-3.0; see [LICENSE](LICENSE). Upstream screenshots are explicitly labeled as desktop interface references until real web screenshots are available.

## Develop

```bash
npm ci
npm run dev
npm run build
```

Node 22 recommended. The build downloads pinned, hash-verified upstream fonts and illustrative images; it does not fetch or run the Flow Web application. This site contains no Rust server or video playback runtime.

## Deploy

In Settings → Pages select GitHub Actions as the source, then run the **Deploy Flow Web Site** workflow. The site uses relative asset paths for project Pages hosting. No backend or secrets are required.

Production: https://advancefeescam.github.io/Flow-Web-Site/

## Credits

Original website: [Flow-Tube/Flow-Website](https://github.com/Flow-Tube/Flow-Website). Original design inspiration: [Zen Browser](https://zen-browser.app). Original Flow and FlowNeuro: A-EDev and contributors. Font notices are in [public/fonts/LICENSE.txt](public/fonts/LICENSE.txt). All support links point to the original Flow project.
