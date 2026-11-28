# Sushbot site

Static site for https://sushbot.sush24.com, deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`. The installers are
GitHub release assets of this repo; the source code is in a separate private repo.

## Publish a new installer

Build on Windows (see the `windows-release` skill in the app repo), then:

```powershell
$v = "0.2.25"
Copy-Item release\SushBot-$v-setup.exe release\SushBot-setup.exe
gh release create "v$v" --repo sushant24-ai/sushbot-site --title "Sushbot $v" `
  release\SushBot-setup.exe release\SushBot-$v-win-x64.zip
```

The download button uses `releases/latest/download/SushBot-setup.exe`, so keep
that exact file name on every release. The page reads the latest release for the
version and size.

## DNS (Cloudflare)

| Type  | Name    | Target                 | Proxy              |
| ----- | ------- | ---------------------- | ------------------ |
| CNAME | sushbot | sushant24-ai.github.io | DNS only (grey)    |

Then Settings → Pages → Custom domain `sushbot.sush24.com` → wait for the
certificate → tick **Enforce HTTPS**. Switch the proxy on afterwards only if
Cloudflare SSL mode is Full (strict).
