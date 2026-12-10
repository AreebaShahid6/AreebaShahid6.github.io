# Copies your project videos into the "videos" folder with the clean names the website uses.
# Your original files are NOT deleted or changed.
#
# Run it from inside your portfolio folder:
#   powershell -ExecutionPolicy Bypass -File organize-videos.ps1 -Source "C:\path\to\your\videos"
# Add -Compress to also make the videos small (needs ffmpeg) so the site loads fast:
#   powershell -ExecutionPolicy Bypass -File organize-videos.ps1 -Source "C:\path\to\your\videos" -Compress

param(
  [string]$Source = ".",
  [switch]$Compress
)

$map = [ordered]@{
  "4 esclators detection.mp4"            = "escalators.mp4"
  "Lane Detection Segmentation (3).mp4"  = "lane-detection.mp4"
  "fall_guard_linkedin.mp4"              = "fall-guard.mp4"
  "employyees time spent detetcion.mp4"  = "employee-time.mp4"
  "coffee making steps counting .mp4"    = "coffee-steps.mp4"
  "sheeps counting.mp4"                  = "sheep-counting.mp4"
  "cow_counter_dashboard.mp4"            = "cow-counter.mp4"
  "Traffic Analyzer.mp4"                 = "traffic-analyzer.mp4"
  "night_traffic detection.mp4"          = "night-traffic.mp4"
  "pathole detection.mp4"                = "pothole-detection.mp4"
  "parking.mp4"                          = "parking.mp4"
  "crowd analysis.mp4"                   = "crowd-analysis.mp4"
  "football.mp4"                         = "football.mp4"
  "eggs_counting.mp4"                    = "egg-counting.mp4"
  "package food detection.mp4"           = "packaged-food.mp4"
  "apple counting.mp4"                   = "apple-counting.mp4"
}

$dest = Join-Path $PSScriptRoot "videos"
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$hasFfmpeg = $null -ne (Get-Command ffmpeg -ErrorAction SilentlyContinue)
if ($Compress -and -not $hasFfmpeg) {
  Write-Host "ffmpeg not found, so videos will be copied without compressing." -ForegroundColor Yellow
  Write-Host "Install it with:  winget install Gyan.FFmpeg   then open a new PowerShell and run this again." -ForegroundColor Yellow
}

foreach ($name in $map.Keys) {
  $in  = Join-Path $Source $name
  $out = Join-Path $dest $map[$name]
  if (-not (Test-Path -LiteralPath $in)) { Write-Host "MISSING  $name" -ForegroundColor Red; continue }

  if ($Compress -and $hasFfmpeg) {
    # 720p, H.264, no audio, web-ready: usually 3-10 MB per video
    ffmpeg -y -loglevel error -i "$in" -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -an -movflags +faststart "$out"
    $mb = [math]::Round((Get-Item -LiteralPath $out).Length / 1MB, 1)
    Write-Host "OK  $name  ->  videos\$($map[$name])  ($mb MB)" -ForegroundColor Green
  } else {
    Copy-Item -LiteralPath $in -Destination $out -Force
    Write-Host "OK  $name  ->  videos\$($map[$name])" -ForegroundColor Green
  }
}
Write-Host "`nDone. Open index.html or run run-portfolio.bat to see your site." -ForegroundColor Cyan
