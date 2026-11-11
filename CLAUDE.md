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

## Dev ports

`5310` = `npm run serve` (http-server over `dist/`), `5321` = the .NET host. A server left over from an
earlier session keeps its port and locks `bin\AbilitiesIndiaExpo.Web.exe`, which fails the next build
with MSB3027/MSB3021. Check with `Get-NetTCPConnection -State Listen -LocalPort 5310,5321`, and
confirm the owning PID's command line before stopping anything — other repos on this machine use 5310 too.

The `StopRunningSite` target in the csproj only stops copies started from *this* project's `bin\`.

## Deploying

`bash tools/publish-preview.sh` pushes the noindex client preview to
abilitiesindiaexpo.eventtitans.com (S3 + CloudFront, AWS profile `t99`). It is not the production deploy.
