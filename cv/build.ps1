# Rebuild Pengfei_Su_CV.pdf. Run from this folder, or from anywhere:
#   powershell -ExecutionPolicy Bypass -File cv\build.ps1
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Get-Command pdflatex -ErrorAction SilentlyContinue)) {
    Write-Error "pdflatex was not found. Install TeX Live or MiKTeX and reopen PowerShell."
}

pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
Write-Host "Wrote $PSScriptRoot\Pengfei_Su_CV.pdf"
