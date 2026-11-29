$ErrorActionPreference = 'Stop'
$portalRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $portalRoot
$portalNodeDirectory = Join-Path $portalRoot '.tools\node-v26.13.1-win-x64'
if (Test-Path -LiteralPath (Join-Path $portalNodeDirectory 'node.exe')) {
  $env:Path = $portalNodeDirectory + ';' + $env:Path
}
if ([int]((& node -p 'process.versions.node.split(".")[0]')) -ne 26) {
  throw 'Use Node.js 26 LTS for this project.'
}
& npm run dev
exit $LASTEXITCODE
