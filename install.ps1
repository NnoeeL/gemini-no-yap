<#
.SYNOPSIS
  1-Click Windows PowerShell Installer for Gemini No-Yap (prompt-clarifier + concise-accurate-mode)
.DESCRIPTION
  Installs the skills either as a full Global Antigravity/Gemini Plugin (default), standalone global skills,
  or workspace-local skills (.agents/skills/). Works even without Node.js installed.
.PARAMETER Mode
  Installation target: 'plugin' (default), 'skills', 'workspace', or 'claude'.
#>
param(
  [ValidateSet('plugin', 'skills', 'workspace', 'claude')]
  [string]$Mode = 'plugin'
)

$ErrorActionPreference = 'Stop'
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$PluginName = 'gemini-no-yap'
$Skills = @('prompt-clarifier', 'concise-accurate-mode')

Write-Host "==> Installing Gemini No-Yap (Mode: $Mode)..." -ForegroundColor Cyan

if ($Mode -eq 'plugin') {
  $Dest = Join-Path $HOME ".gemini\config\plugins\$PluginName"
  New-Item -ItemType Directory -Force -Path $Dest | Out-Null
  Copy-Item -Force (Join-Path $RepoRoot 'plugin.json') (Join-Path $Dest 'plugin.json')
  if (Test-Path (Join-Path $RepoRoot 'README.md')) {
    Copy-Item -Force (Join-Path $RepoRoot 'README.md') (Join-Path $Dest 'README.md')
  }
  foreach ($Dir in @('assets', 'rules', 'skills')) {
    $TargetDir = Join-Path $Dest $Dir
    if (Test-Path $TargetDir) { Remove-Item -Recurse -Force $TargetDir }
    Copy-Item -Recurse -Force (Join-Path $RepoRoot $Dir) $TargetDir
  }
  Write-Host "[OK] Installed Global Plugin at: $Dest" -ForegroundColor Green
}
elseif ($Mode -eq 'skills') {
  $BaseDest = Join-Path $HOME ".gemini\config\skills"
  foreach ($Skill in $Skills) {
    $TargetDir = Join-Path $BaseDest $Skill
    if (Test-Path $TargetDir) { Remove-Item -Recurse -Force $TargetDir }
    New-Item -ItemType Directory -Force -Path $BaseDest | Out-Null
    Copy-Item -Recurse -Force (Join-Path $RepoRoot "skills\$Skill") $TargetDir
    Write-Host "[OK] Installed Global Skill: $TargetDir" -ForegroundColor Green
  }
}
elseif ($Mode -eq 'workspace') {
  $BaseDest = Join-Path (Get-Location) ".agents\skills"
  foreach ($Skill in $Skills) {
    $TargetDir = Join-Path $BaseDest $Skill
    if (Test-Path $TargetDir) { Remove-Item -Recurse -Force $TargetDir }
    New-Item -ItemType Directory -Force -Path $BaseDest | Out-Null
    Copy-Item -Recurse -Force (Join-Path $RepoRoot "skills\$Skill") $TargetDir
    Write-Host "[OK] Installed Workspace Skill: $TargetDir" -ForegroundColor Green
  }
}
elseif ($Mode -eq 'claude') {
  $BaseDest = Join-Path $HOME ".claude\skills"
  foreach ($Skill in $Skills) {
    $TargetDir = Join-Path $BaseDest $Skill
    if (Test-Path $TargetDir) { Remove-Item -Recurse -Force $TargetDir }
    New-Item -ItemType Directory -Force -Path $BaseDest | Out-Null
    Copy-Item -Recurse -Force (Join-Path $RepoRoot "skills\$Skill") $TargetDir
    Write-Host "[OK] Installed Claude Code Skill: $TargetDir" -ForegroundColor Green
  }
}

Write-Host "==> Done! Restart or open a new turn in Antigravity / Gemini CLI to use the skills." -ForegroundColor Cyan
