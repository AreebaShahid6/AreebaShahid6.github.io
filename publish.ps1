# Compresses big videos, forces browsers to load the newest files, then uploads everything.
# Run:  powershell -ExecutionPolicy Bypass -File publish.ps1

param([string]$Message = "Update portfolio")
Set-Location $PSScriptRoot
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")

# shrink videos that are still big AND taller than 720p (already-compressed ones are skipped)
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
  Get-ChildItem videos\*.mp4 -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 15MB } | ForEach-Object {
    $h = [int](ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 $_.FullName)
    if ($h -gt 720) {
      Write-Host "Compressing $($_.Name)..." -ForegroundColor Yellow
      $tmp = Join-Path $_.DirectoryName ("tmp_" + $_.Name)
      ffmpeg -y -loglevel error -i $_.FullName -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -an -movflags +faststart $tmp
      if (Test-Path $tmp) { Move-Item -Force $tmp $_.FullName }
    }
  }
}

# new version stamp so every visitor gets the latest code (no old cached copy)
$stamp = Get-Date -Format "yyyyMMddHHmmss"
$file = Join-Path $PSScriptRoot "index.html"
$html = [IO.File]::ReadAllText($file, [Text.Encoding]::UTF8)
$html = [regex]::Replace($html, '(style\.css|projects\.js|script\.js)(\?v=\d+)?"', ('$1?v=' + $stamp + '"'))
[IO.File]::WriteAllText($file, $html, (New-Object Text.UTF8Encoding $false))

git add -A
git commit -m "$Message"
git push
Write-Host "`nDone! Your site updates in 1-2 minutes: https://areebashahid6.github.io" -ForegroundColor Green