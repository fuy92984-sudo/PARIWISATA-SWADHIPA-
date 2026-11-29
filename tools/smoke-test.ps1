$ErrorActionPreference = 'Continue'
$root = Split-Path $PSScriptRoot -Parent
$python = Get-Command python -ErrorAction SilentlyContinue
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
  ForEach-Object { ($_.Groups[1].Value -split '[?#]', 2)[0] } |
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
Write-Host '3. Served over HTTP (Python static server)'

if (-not $python) {
  Write-Host 'SKIP  Python was not found, so the HTTP check could not run.' -ForegroundColor Yellow
} else {
  $proc = Start-Process -FilePath $python.Source `
    -ArgumentList "-m http.server $port --bind 127.0.0.1 --directory `"$root`"" `
    -WindowStyle Hidden -PassThru
  Start-Sleep -Seconds 2

  try {
    if ($proc.HasExited) {
      Fail 'Python static server did not start.'
    } else {
      $destinationPages = Get-ChildItem -Path (Join-Path $root 'destinations') -Filter '*.html' -File |
        ForEach-Object { 'destinations/' + $_.Name }
      $routes = @('index.html', 'explore/index.html', 'plan/index.html', 'passport/index.html', 'local/index.html')
      $targets = $routes + $destinationPages + $refs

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
    }
  } finally {
    if ($proc -and -not $proc.HasExited) {
      Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
  }
}

Write-Host ''
if ($failures.Count -eq 0) {
  Write-Host 'SMOKE TEST PASSED' -ForegroundColor Green
  exit 0
} else {
  Write-Host ("SMOKE TEST FAILED: " + $failures.Count + ' problem(s)') -ForegroundColor Red
  exit 1
}