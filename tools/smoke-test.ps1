$ErrorActionPreference = 'Continue'
$root = Split-Path $PSScriptRoot -Parent
$php = 'C:\xamppp\php\php.exe'
$port = 8123
$failures = @()

function Fail($message) {
  $script:failures += $message
  Write-Host ("FAIL  " + $message) -ForegroundColor Red
}

function Pass($message) {
  Write-Host ("ok    " + $message) -ForegroundColor Green
}

$htmlPath = Join-Path $root 'index.html'
if (-not (Test-Path $htmlPath)) {
  Write-Host 'index.html not found.' -ForegroundColor Red
  exit 1
}
$html = Get-Content $htmlPath -Raw

Write-Host ''
Write-Host '1. Local assets referenced by the page'
$refs = [regex]::Matches($html, '(?:src|href)="(assets/[^"]+)"') |
  ForEach-Object { $_.Groups[1].Value } |
  Sort-Object -Unique

foreach ($ref in $refs) {
  $path = Join-Path $root ($ref -replace '/', '\')
  if (Test-Path $path) { Pass $ref } else { Fail "missing file: $ref" }
}

Write-Host ''
Write-Host '2. In-page anchors'
$anchors = [regex]::Matches($html, 'href="#([a-zA-Z][\w-]*)"') |
  ForEach-Object { $_.Groups[1].Value } |
  Sort-Object -Unique

foreach ($anchor in $anchors) {
  if ($html -match ('id="' + [regex]::Escape($anchor) + '"')) {
    Pass "#$anchor"
  } else {
    Fail "anchor target missing: #$anchor"
  }
}

Write-Host ''
Write-Host '3. Served over HTTP (PHP built-in server)'

if (-not (Test-Path $php)) {
  Write-Host "SKIP  PHP CLI not found at $php, so the HTTP check could not run." -ForegroundColor Yellow
} else {
  $proc = Start-Process -FilePath $php `
    -ArgumentList '-S', "127.0.0.1:$port", '-t', ('"' + $root + '"') -WindowStyle Hidden -PassThru
  Start-Sleep -Seconds 2

  $targets = @('index.html') + $refs

  foreach ($target in ($targets | Sort-Object -Unique)) {
    $code = & curl.exe -s -o NUL -w '%{http_code}' ("http://127.0.0.1:$port/" + $target)
    if ($code -eq '200') {
      Pass "200 $target"
    } else {
      Fail "HTTP $code for $target"
    }
  }

  Write-Host ''
  Write-Host '4. Served HTML has no remote image URLs'
  $served = & curl.exe -s ("http://127.0.0.1:$port/index.html")
  if ($served -match 'commons\.wikimedia\.org/wiki/Special:FilePath') {
    Fail 'served HTML still references remote image URLs'
  } else {
    Pass 'no remote image URLs in served HTML'
  }

  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}

Write-Host ''
if ($failures.Count -eq 0) {
  Write-Host 'SMOKE TEST PASSED' -ForegroundColor Green
  exit 0
} else {
  Write-Host ("SMOKE TEST FAILED: " + $failures.Count + ' problem(s)') -ForegroundColor Red
  exit 1
}