#!/usr/bin/env node
/**
 * Gemini No-Yap — Cross-Platform Installer & Validator CLI
 * Zero external dependencies. Works on Windows, macOS, and Linux.
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const PLUGIN_NAME = 'gemini-no-yap';
const SKILLS = ['prompt-clarifier', 'concise-accurate-mode'];

function parseArgs(argv) {
  const args = { command: argv[2] || 'help', mode: 'plugin', target: process.cwd() };
  for (const arg of argv.slice(3)) {
    if (arg.startsWith('--mode=')) args.mode = arg.split('=')[1];
    else if (arg === '--skills-only' || arg === '--skills') args.mode = 'skills';
    else if (arg === '--plugin') args.mode = 'plugin';
    else if (arg === '--workspace') args.mode = 'workspace';
    else if (arg === '--claude') args.mode = 'claude';
    else if (arg.startsWith('--target=')) args.target = path.resolve(arg.split('=')[1]);
  }
  return args;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function validateSkillFile(skillName) {
  const skillPath = path.join(REPO_ROOT, 'skills', skillName, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    throw new Error(`Missing SKILL.md for ${skillName} at ${skillPath}`);
  }
  const content = fs.readFileSync(skillPath, 'utf8');
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    throw new Error(`${skillName}/SKILL.md is missing valid YAML frontmatter (--- ... ---)`);
  }
  const fm = fmMatch[1];
  if (!/^name:\s*\S+/m.test(fm)) {
    throw new Error(`${skillName}/SKILL.md frontmatter is missing 'name' field`);
  }
  if (!/^description:\s*/m.test(fm)) {
    throw new Error(`${skillName}/SKILL.md frontmatter is missing 'description' field`);
  }
  return { skillName, bytes: Buffer.byteLength(content, 'utf8'), lines: content.split(/\r?\n/).length };
}

function runValidate() {
  console.log('[Validate] Checking Gemini No-Yap structure...');
  const manifestPath = path.join(REPO_ROOT, 'plugin.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error('Missing plugin.json at repository root');
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  console.log(`  OK plugin.json -> ${manifest.name} v${manifest.version}`);

  const rulesPath = path.join(REPO_ROOT, 'rules', 'AGENTS.md');
  if (!fs.existsSync(rulesPath)) {
    throw new Error('Missing rules/AGENTS.md');
  }
  console.log(`  OK rules/AGENTS.md (${fs.statSync(rulesPath).size} bytes)`);

  for (const skill of SKILLS) {
    const res = validateSkillFile(skill);
    console.log(`  OK skills/${res.skillName}/SKILL.md (${res.lines} lines, ${res.bytes} bytes)`);
  }
  console.log('\n[Success] All skills and plugin manifests are valid and ready for deployment.');
}

function runInstall(mode, targetDir) {
  runValidate();
  const home = os.homedir();

  if (mode === 'plugin') {
    const dest = path.join(home, '.gemini', 'config', 'plugins', PLUGIN_NAME);
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(path.join(REPO_ROOT, 'plugin.json'), path.join(dest, 'plugin.json'));
    if (fs.existsSync(path.join(REPO_ROOT, 'README.md'))) {
      fs.copyFileSync(path.join(REPO_ROOT, 'README.md'), path.join(dest, 'README.md'));
    }
    copyDirRecursive(path.join(REPO_ROOT, 'assets'), path.join(dest, 'assets'));
    copyDirRecursive(path.join(REPO_ROOT, 'rules'), path.join(dest, 'rules'));
    copyDirRecursive(path.join(REPO_ROOT, 'skills'), path.join(dest, 'skills'));
    console.log(`\n[Installed: Global Plugin] -> ${dest}`);
    console.log('Both skills (prompt-clarifier & concise-accurate-mode) and rules/AGENTS.md are now active globally in Antigravity / Gemini.');
    return;
  }

  if (mode === 'skills') {
    const baseDest = path.join(home, '.gemini', 'config', 'skills');
    for (const skill of SKILLS) {
      const dest = path.join(baseDest, skill);
      copyDirRecursive(path.join(REPO_ROOT, 'skills', skill), dest);
      console.log(`[Installed: Global Skill] -> ${dest}`);
    }
    return;
  }

  if (mode === 'workspace') {
    const baseDest = path.join(targetDir, '.agents', 'skills');
    for (const skill of SKILLS) {
      const dest = path.join(baseDest, skill);
      copyDirRecursive(path.join(REPO_ROOT, 'skills', skill), dest);
      console.log(`[Installed: Workspace Skill] -> ${dest}`);
    }
    return;
  }

  if (mode === 'claude') {
    const baseDest = path.join(home, '.claude', 'skills');
    for (const skill of SKILLS) {
      const dest = path.join(baseDest, skill);
      copyDirRecursive(path.join(REPO_ROOT, 'skills', skill), dest);
      console.log(`[Installed: Claude Code Skill] -> ${dest}`);
    }
    return;
  }

  throw new Error(`Unknown install mode '${mode}'. Use: plugin | skills | workspace | claude`);
}

function runUninstall() {
  const home = os.homedir();
  const targets = [
    path.join(home, '.gemini', 'config', 'plugins', PLUGIN_NAME),
    ...SKILLS.map((s) => path.join(home, '.gemini', 'config', 'skills', s)),
  ];
  for (const t of targets) {
    if (fs.existsSync(t)) {
      fs.rmSync(t, { recursive: true, force: true });
      console.log(`[Removed] ${t}`);
    }
  }
  console.log('[Success] Uninstall complete.');
}

function printHelp() {
  console.log(`
Gemini No-Yap CLI (v2.0.0)
Usage:
  node ./bin/cli.mjs validate                      Validate SKILL.md frontmatter & plugin structure
  node ./bin/cli.mjs install --mode=plugin         Install as a full global Antigravity/Gemini plugin (Recommended)
  node ./bin/cli.mjs install --mode=skills         Install standalone skills into ~/.gemini/config/skills/
  node ./bin/cli.mjs install --mode=workspace      Install skills into ./.agents/skills/ of current project
  node ./bin/cli.mjs install --mode=claude         Install skills into ~/.claude/skills/
  node ./bin/cli.mjs uninstall                     Remove global plugin/skills installation
`);
}

try {
  const { command, mode, target } = parseArgs(process.argv);
  if (command === 'validate' || command === 'check') runValidate();
  else if (command === 'install') runInstall(mode, target);
  else if (command === 'uninstall' || command === 'remove') runUninstall();
  else printHelp();
} catch (err) {
  console.error(`\n[Error] ${err.message}`);
  process.exit(1);
}
