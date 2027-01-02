# Rebuild both CVs. Run from this folder, or from anywhere:
#   powershell -ExecutionPolicy Bypass -File cv\build.ps1
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

function Build-Cv {
    param(
        [Parameter(Mandatory = $true)][string]$Engine,
        [Parameter(Mandatory = $true)][string]$File
    )
    if (-not (Get-Command $Engine -ErrorAction SilentlyContinue)) {
        Write-Error "$Engine was not found. Install TeX Live or MiKTeX (XeLaTeX and ctex/Fandol for the Chinese CV) and reopen PowerShell."
    }
    & $Engine -interaction=nonstopmode -halt-on-error $File
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    & $Engine -interaction=nonstopmode -halt-on-error $File
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Build-Cv -Engine pdflatex -File Pengfei_Su_CV.tex
Build-Cv -Engine xelatex -File Pengfei_Su_CV_zh.tex
Write-Host "Wrote $PSScriptRoot\Pengfei_Su_CV.pdf"
Write-Host "Wrote $PSScriptRoot\Pengfei_Su_CV_zh.pdf"
