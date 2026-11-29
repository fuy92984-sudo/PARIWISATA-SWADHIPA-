# Downloads the Wikimedia Commons photos used by Explore Lampung into assets/img.
# Run from the project root:  powershell -ExecutionPolicy Bypass -File tools\fetch-images.ps1
# Every file below was chosen from a Commons search for its subject; the source
# page for each is listed in assets/img/CREDITS.md.

$ErrorActionPreference = 'Stop'
$base = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
$outDir = Join-Path $PSScriptRoot '..\assets\img'
$null = New-Item -ItemType Directory -Force -Path $outDir

# name = Commons file, width = thumbnail width, out = local filename
$imagesByFeature = [ordered]@{
  Destinations = @(
    @{ name = 'Pahawang Island, Indonesia.jpg'; width = 1600; out = 'pahawang.jpg' },
    @{ name = 'TN Way Kambas.jpg'; width = 800; out = 'way-kambas.jpg' },
    @{ name = 'Landscape of coconut island in Kiluan Bay.jpg'; width = 800; out = 'teluk-kiluan.jpg' },
    @{ name = 'Menara Siger.jpg'; width = 800; out = 'menara-siger.jpg' },
    @{ name = 'Gigi hiu (1).jpg'; width = 960; out = 'gigi-hiu.jpg' },
    @{ name = 'Pagi hari di Danau Ranau.jpg'; width = 960; out = 'danau-ranau.jpg' },
    @{ name = 'Pantai mutun.jpg'; width = 960; out = 'pantai-mutun.jpg' },
    @{ name = 'Anak krakatau sebelum tsunami.jpg'; width = 800; out = 'anak-krakatau.jpg' }
  )
  Packages = @(
    @{ name = 'Kapal menuju pahawang.jpg'; width = 1280; out = 'pahawang-trip.jpg' },
    @{ name = 'Senjakala Way Kambas.jpg'; width = 800; out = 'way-kambas-senja.jpg' },
    @{ name = 'Teluk kiluan lampung.jpg'; width = 960; out = 'teluk-kiluan-trip.jpg' },
    @{ name = 'Pantai Batu Tihang.jpg'; width = 800; out = 'batu-tihang.jpg' }
  )
  LocalProducts = @(
    @{ name = 'Kopi luwak pekonan - panoramio.jpg'; width = 320; out = 'kopi.jpg' },
    @{ name = 'Black and red tapis.png'; width = 320; out = 'tapis.png' },
    @{ name = 'Keripik Pisang, Marning, Keripik Singkong.jpg'; width = 320; out = 'keripik.jpg' }
  )
  Culture = @(
    @{ name = 'WikiNgigel – Tari Sigeh Pengunten – Tulang Bawang Barat (12 July 2026) – 19.jpg'; width = 1200; out = 'tari-sigeh.jpg' },
    @{ name = "Woman's Ceremonial Skirt (Tapis) MET DP145517.jpg"; width = 320; out = 'tapis-met.jpg' }
  )
  AboutAndClosing = @(
    @{ name = 'Sumatran Rhinoceros Way Kambas 2008.jpg'; width = 800; out = 'badak.jpg' },
    @{ name = '2. Sunset Pesisir Barat, Lampung 2016.jpg'; width = 1600; out = 'pesisir-senja.jpg' }
  )
}

$failed = @()

foreach ($feature in $imagesByFeature.GetEnumerator()) {
  foreach ($f in $feature.Value) {
    $uri = $base + [uri]::EscapeDataString($f.name) + '?width=' + $f.width
    $target = Join-Path $outDir $f.out
    try {
      Invoke-WebRequest -Uri $uri -OutFile $target -MaximumRedirection 8 -UseBasicParsing -ErrorAction Stop
      $size = (Get-Item $target).Length
      if ($size -lt 5000) { throw "file is only $size bytes" }
      '{0,-24} {1,8} bytes' -f $f.out, $size
    }
    catch {
      $failed += "$($f.out): $($_.Exception.Message)"
    }
  }
}

if ($failed.Count -gt 0) {
  ''
  'FAILED:'
  $failed | ForEach-Object { $_ }
  exit 1
}

''
'All images downloaded.'