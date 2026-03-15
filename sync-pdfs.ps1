<#
sync-pdfs.ps1

Copies the three PDF files from the project root into assets/pdfs/ (overwriting placeholders),
then prints their file sizes and verifies that each file begins with the PDF header "%PDF".

Usage (PowerShell, run from project root):
    .\sync-pdfs.ps1

If you prefer to keep root copies, the script copies (does not move) the files.
#>

Set-StrictMode -Version Latest

$files = @(
    'How to make money online.pdf',
    'Social media content growth-1.pdf',
    'BOOKS.YOSSR.COM-Dropshipping And Affiliate Marketing (1).pdf'
)

$destDir = Join-Path -Path $PSScriptRoot -ChildPath 'assets\pdfs'
if (-not (Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir | Out-Null }

foreach ($f in $files) {
    $src = Join-Path -Path $PSScriptRoot -ChildPath $f
    $dst = Join-Path -Path $destDir -ChildPath $f

    if (-not (Test-Path $src)) {
        Write-Host "[MISSING] $f not found in project root." -ForegroundColor Yellow
        continue
    }

    Copy-Item -Path $src -Destination $dst -Force
    $info = Get-Item $dst
    $size = $info.Length

    # Read first 4 bytes to check for %PDF
    $fs = [System.IO.File]::OpenRead($dst)
    try {
        $buf = New-Object byte[] 4
        $fs.Read($buf, 0, 4) | Out-Null
    } finally { $fs.Close() }

    $header = -join ($buf | ForEach-Object {[char]$_})
    $isPdf = $header -eq '%PDF'

    if ($isPdf) {
        Write-Host "[OK]    $f -> assets/pdfs/ (size: $size bytes)" -ForegroundColor Green
    } else {
        Write-Host "[WARN]  $f copied but does not appear to be a PDF (header: '$header')." -ForegroundColor Red
        Write-Host "        This usually means the source file is a placeholder text file rather than a real PDF."
    }
}

Write-Host "\nWhen finished, open index.html in your browser (double-click or: ii .\index.html)." -ForegroundColor Cyan
Write-Host "If PDF preview still fails, run a simple static server to avoid local file restrictions (see README)." -ForegroundColor Cyan
