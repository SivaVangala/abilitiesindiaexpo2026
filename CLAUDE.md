# Abilities India Expo — Version B

Static site generated into `dist/` by `node build/build.js`. `host/AbilitiesIndiaExpo.Web`
is only an ASP.NET static-file host for that folder; there is no server-side rendering and no database.

## Never run these in the foreground — they block until killed

Each of the following runs until interrupted. In an agent shell there is nothing to interrupt it,
so the command sits there until the tool's timeout and the terminal looks frozen:

| Don't | Do instead |
| --- | --- |
| `npm run serve` | run it in the background (`run_in_background`), then `curl http://localhost:5310/` |
| `dotnet run` / `dotnet watch` | background it the same way, then `curl http://localhost:5321/` |
| `Run-AbilitiesIndiaExpo.bat` | user-facing only — it ends in `pause` and waits on a keypress forever |

Safe and quick: `node build/build.js`, `npm run qa`, `npm run og`, `git` commands.

## Stop `npm run serve` before rebuilding — it destroys `dist/`

`http-server` holds open handles inside `dist/`, and `node build/build.js` wipes `dist/` before
writing. On Windows that wipe is **not atomic**: it deletes entries alphabetically, hits the first
locked file, and throws

```
Error: EPERM: operation not permitted, lstat '...\dist\assets\docs\MSME-User-Manual-Domestic-Trade-Fair.pdf'
```

leaving `dist/` **partly deleted** — everything before that file is gone. Observed 12 Nov 2026:
`404.html`, `about/`, `accessibility/`, `accessibility-statement/` and `ambassadors/` vanished, 45
pages instead of 50, and the .NET host then threw `FileNotFoundException` on `dist\404.html`. The
site looks fine until you open one of the missing pages.

So: **stop the server, build, then restart it.** Two traps when you do:

- `TaskStop` on the backgrounded `npm run serve` kills the npm wrapper but **leaves the
  `http-server` child alive and still holding the port and the file handles.** Always confirm with
  `Get-NetTCPConnection -State Listen -LocalPort 5310` afterwards and stop the surviving PID by id.
- **Never pipe the build through `grep`/`head`.** `node build/build.js 2>&1 | grep -i warning | head -5`
  swallows this exact crash and reports success, because the pipeline's exit status is `head`'s, not
  the build's. Redirect to a file and check `$?`, then read the file.

After any build, confirm the output is whole rather than assuming it:
`find dist -name "index.html" -o -name "404.html" | wc -l` must print **54**. It was 50 until
16 Nov 2026, when `/sponsorship/` was added, 51 until 17 Nov, when `/advertising/` was, and 52
until 19 Nov, when the Fashion Show arrived as a pair — `/expo/fashion-show/` describes it and
`/programs/fashion-show-model/` registers for it. Every new programme costs two pages like that.
There is no build flag: every build produces the whole site. `AIE_VENUE_ADS` existed for one day
and is gone — it made ordinary builds quietly drop the advertising page and its menu entry.

## Dev ports

`5310` = `npm run serve` (http-server over `dist/`), `5321` = the .NET host. A server left over from an
earlier session keeps its port and locks `bin\AbilitiesIndiaExpo.Web.exe`, which fails the next build
with MSB3027/MSB3021. Check with `Get-NetTCPConnection -State Listen -LocalPort 5310,5321`, and
confirm the owning PID's command line before stopping anything — other repos on this machine use 5310 too.

The `StopRunningSite` target in the csproj only stops copies started from *this* project's `bin\`.

## Deploying

`bash tools/publish-preview.sh` pushes the noindex client preview to
abilitiesindiaexpo.eventtitans.com (S3 + CloudFront, AWS profile `t99`). It is not the production deploy.
