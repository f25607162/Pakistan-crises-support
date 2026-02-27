param(
    [string]$DestFolder = ".devtools"
)

if (-not (Test-Path $DestFolder)) {
    New-Item -ItemType Directory -Path $DestFolder | Out-Null
}

$zip = "$DestFolder\ngrok.zip"
$exe = "$DestFolder\ngrok.exe"

Write-Host "Downloading ngrok..."
Invoke-WebRequest -Uri "https://bin.equinox.io/c/4VmDzA7iaHb/ngrok-stable-windows-amd64.zip" -OutFile $zip

Write-Host "Extracting..."
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::ExtractToDirectory($zip, $DestFolder)

if (Test-Path $exe) {
    Write-Host "ngrok installed to $exe"
} else {
    Write-Host "Extraction complete. Check $DestFolder for ngrok.exe"
}

Write-Host "Remove the zip file? (y/N)"
$resp = Read-Host
if ($resp -eq 'y') { Remove-Item $zip }
