# Adds a new project card to your portfolio, then publishes it.
# Run in the terminal (inside the Areeba-Portfolio folder):
#   powershell -ExecutionPolicy Bypass -File add-project.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")

function Esc([string]$s) { return ($s -replace '\\','\\' -replace '"','\"').Trim() }

Write-Host "`n=== Add a new project to your portfolio ===`n" -ForegroundColor Cyan
$t    = Read-Host "Project name            (e.g. HenTrack)"
$s    = Read-Host "Short subtitle          (e.g. Poultry Hen Counter)"
Write-Host "Category: 1) Retail & Crowds  2) Traffic & Roads  3) Health & Farming  4) Workplace & Industry  5) Sports"
$c    = Read-Host "Pick 1-5 (or type a new category name)"
$cats = @{ "1"="Retail & Crowds"; "2"="Traffic & Roads"; "3"="Health & Farming"; "4"="Workplace & Industry"; "5"="Sports" }
$cat  = if ($cats.ContainsKey($c)) { $cats[$c] } else { $c }
$d    = Read-Host "Description, 1-2 sentences"
$tech = Read-Host "Tech, comma separated   (e.g. YOLO26, BoT-SORT, Roboflow)"
$lbl  = Read-Host "Red label on the card   (e.g. hen 0.95)"
$vid  = Read-Host "Video file: drag the .mp4 into this window and press Enter (or just Enter for none)"
$post = Read-Host "LinkedIn post link      (or Enter for none)"
$gh   = Read-Host "GitHub link             (or Enter for none)"

if (-not $t) { Write-Host "A project name is needed." -ForegroundColor Red; exit 1 }
if (-not $lbl) { $lbl = $t.ToLower() }

# copy + compress the video
$slug = ($t.ToLower() -replace '[^a-z0-9]+','-').Trim('-')
$vpath = ""
$vid = $vid.Trim().Trim('"').Trim("'")
if ($vid) {
  if (-not (Test-Path -LiteralPath $vid)) { Write-Host "Video not found: $vid" -ForegroundColor Red; exit 1 }
  New-Item -ItemType Directory -Force -Path videos | Out-Null
  $out = "videos\$slug.mp4"
  if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
    Write-Host "Compressing video..." -ForegroundColor Yellow
    ffmpeg -y -loglevel error -i "$vid" -vf "scale=-2:'min(720,ih)'" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -an -movflags +faststart "$out"
  }
  if (-not (Test-Path $out)) { Copy-Item -LiteralPath $vid -Destination $out -Force }
  $vpath = "videos/$slug.mp4"
  Write-Host "Video saved as $out" -ForegroundColor Green
}

$techList = ($tech -split ',' | Where-Object { $_.Trim() } | ForEach-Object { '"' + (Esc $_) + '"' }) -join ','
$block = @"
  { t:"$(Esc $t)", s:"$(Esc $s)", cat:"$(Esc $cat)", lbl:"$(Esc $lbl)",
    d:"$(Esc $d)",
    tech:[$techList],
    video:"$vpath", github:"$(Esc $gh)", post:"$(Esc $post)" },
"@

$file = Join-Path $PSScriptRoot "projects.js"
$marker = "// NEW PROJECTS ARE ADDED BELOW THIS LINE"
$text = [IO.File]::ReadAllText($file, [Text.Encoding]::UTF8)
if (-not $text.Contains($marker)) { Write-Host "Marker line missing in projects.js" -ForegroundColor Red; exit 1 }
$text = $text.Replace($marker, $marker + "`r`n" + $block)
[IO.File]::WriteAllText($file, $text, (New-Object Text.UTF8Encoding $false))
Write-Host "`nAdded '$t' to the top of your projects." -ForegroundColor Green

$go = Read-Host "Publish it online now? (y/n)"
if ($go -eq "y") { & (Join-Path $PSScriptRoot "publish.ps1") -Message "Add project: $t" }
else { Write-Host "Later, run:  powershell -ExecutionPolicy Bypass -File publish.ps1" -ForegroundColor Cyan }