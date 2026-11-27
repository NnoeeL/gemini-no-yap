#!/usr/bin/env bash
# 1-Click macOS / Linux / Git Bash Installer for Gemini No-Yap
set -euo pipefail

MODE="${1:-plugin}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PLUGIN_NAME="gemini-no-yap"
SKILLS=("prompt-clarifier" "concise-accurate-mode")

echo "==> Installing Gemini No-Yap (Mode: ${MODE})..."

case "${MODE}" in
  plugin|--plugin)
    DEST="${HOME}/.gemini/config/plugins/${PLUGIN_NAME}"
    mkdir -p "${DEST}"
    cp -f "${REPO_ROOT}/plugin.json" "${DEST}/plugin.json"
    [ -f "${REPO_ROOT}/README.md" ] && cp -f "${REPO_ROOT}/README.md" "${DEST}/README.md"
    for dir in assets rules skills; do
      rm -rf "${DEST}/${dir}"
      cp -R "${REPO_ROOT}/${dir}" "${DEST}/${dir}"
    done
    echo "[OK] Installed Global Plugin at: ${DEST}"
    ;;
  skills|--skills)
    BASE_DEST="${HOME}/.gemini/config/skills"
    mkdir -p "${BASE_DEST}"
    for skill in "${SKILLS[@]}"; do
      rm -rf "${BASE_DEST}/${skill}"
      cp -R "${REPO_ROOT}/skills/${skill}" "${BASE_DEST}/${skill}"
      echo "[OK] Installed Global Skill: ${BASE_DEST}/${skill}"
    done
    ;;
  workspace|--workspace)
    BASE_DEST="$(pwd)/.agents/skills"
    mkdir -p "${BASE_DEST}"
    for skill in "${SKILLS[@]}"; do
      rm -rf "${BASE_DEST}/${skill}"
      cp -R "${REPO_ROOT}/skills/${skill}" "${BASE_DEST}/${skill}"
      echo "[OK] Installed Workspace Skill: ${BASE_DEST}/${skill}"
    done
    ;;
  claude|--claude)
    BASE_DEST="${HOME}/.claude/skills"
    mkdir -p "${BASE_DEST}"
    for skill in "${SKILLS[@]}"; do
      rm -rf "${BASE_DEST}/${skill}"
      cp -R "${REPO_ROOT}/skills/${skill}" "${BASE_DEST}/${skill}"
      echo "[OK] Installed Claude Code Skill: ${BASE_DEST}/${skill}"
    done
    ;;
  *)
    echo "Usage: ./install.sh [plugin|skills|workspace|claude]"
    exit 1
    ;;
esac

echo "==> Done! Skills are active on your next agent turn."
