# Compresses any big videos, then uploads all changes to your live portfolio.
# Run:  powershell -ExecutionPolicy Bypass -File publish.ps1

param([string]$Message = "Update portfolio")
Set-Location $PSScriptRoot
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")

# shrink any video over 15 MB so the site stays fast
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  Get-ChildItem videos\*.mp4 -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 15MB } | ForEach-Object {
    Write-Host "Compressing $($_.Name)..." -ForegroundColor Yellow
    $tmp = Join-Path $_.DirectoryName ("tmp_" + $_.Name)
    ffmpeg -y -loglevel error -i $_.FullName -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -an -movflags +faststart $tmp
    if (Test-Path $tmp) { Move-Item -Force $tmp $_.FullName }
  }
}

git add -A
git commit -m "$Message"
git push
Write-Host "`nDone! Your site updates in 1-2 minutes: https://areebashahid6.github.io" -ForegroundColor Green