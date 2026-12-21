#!/usr/bin/env node
/**
 * 把 App 里「导出 personal.json」得到的专属定制写进项目：
 *   - 称呼 / 署名 / 信正文  → src/data/personal.json
 *   - 四张合照（data URL）  → public/personal/photo-1.jpg ...
 *
 * 用法：
 *   node scripts/personalize.mjs                 # 自动在项目文件夹和「下载」文件夹里找 personal.json
 *   node scripts/personalize.mjs 某个文件.json    # 指定文件
 *   node scripts/personalize.mjs --auto          # 没找到就跳过（给一键脚本用）
 *   node scripts/personalize.mjs --reset         # 恢复成默认的通用内容
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_FILE = path.join(ROOT, 'src', 'data', 'personal.json');
const PHOTO_DIR = path.join(ROOT, 'public', 'personal');
const MAX_PHOTOS = 4;

const args = process.argv.slice(2);
const reset = args.includes('--reset');
const auto = args.includes('--auto');
const explicit = args.find((arg) => !arg.startsWith('--'));

function findInput() {
  if (explicit) {
    const full = path.resolve(process.cwd(), explicit);
    if (!fs.existsSync(full)) throw new Error(`找不到文件：${full}`);
    return full;
  }

  const dirs = [
    ROOT,
    path.join(os.homedir(), 'Downloads'),
    path.join(os.homedir(), 'OneDrive', 'Downloads'),
    path.join(os.homedir(), '桌面'),
    path.join(os.homedir(), 'Desktop'),
  ];
  const candidates = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      if (/^personal.*\.json$/i.test(name)) candidates.push(path.join(dir, name));
    }
  }
  candidates.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return candidates[0] || null;
}

function cleanText(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function cleanLetter(value) {
  return typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim().slice(0, 1200) : '';
}

function resetAll() {
  fs.writeFileSync(DATA_FILE, 'null\n', 'utf8');
  fs.rmSync(PHOTO_DIR, { recursive: true, force: true });
  console.log('已恢复为默认的通用内容（称呼、信、回忆插画都是初始版本）。');
}

if (reset) {
  resetAll();
  process.exit(0);
}

const input = findInput();
if (!input) {
  if (auto) {
    console.log('没有找到新的 personal.json —— 沿用上一次的定制内容。');
    process.exit(0);
  }
  console.error('没有找到 personal.json。');
  console.error('请先在 App 的「定制这份礼物」里点「导出 personal.json」，或把文件放到项目文件夹后重试。');
  process.exit(1);
}

let raw;
try {
  raw = JSON.parse(fs.readFileSync(input, 'utf8'));
} catch {
  console.error(`读取失败：${input} 不是有效的 JSON 文件。请重新从 App 里导出一次。`);
  process.exit(1);
}
if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
  console.error('personal.json 的内容格式不对，请重新从 App 里导出一次。');
  process.exit(1);
}

const output = {};
const hisName = cleanText(raw.hisName, 12);
const myName = cleanText(raw.myName, 12);
const letter = cleanLetter(raw.letter);
if (hisName) output.hisName = hisName;
if (myName) output.myName = myName;
if (letter) output.letter = letter;

const memoriesIn = Array.isArray(raw.memories) ? raw.memories.slice(0, MAX_PHOTOS) : [];
const memoriesOut = [];
const keptFiles = new Set();
let photoCount = 0;
let photoBytes = 0;

for (let index = 0; index < MAX_PHOTOS; index += 1) {
  const incoming = memoriesIn[index];
  const entry = {};
  if (incoming && typeof incoming === 'object') {
    const caption = cleanText(incoming.caption, 120);
    if (caption) entry.caption = caption;

    const photo = typeof incoming.photo === 'string' ? incoming.photo.trim() : '';
    const match = /^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/i.exec(photo);
    if (match) {
      const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length > 0) {
        fs.mkdirSync(PHOTO_DIR, { recursive: true });
        const fileName = `photo-${index + 1}.${ext}`;
        fs.writeFileSync(path.join(PHOTO_DIR, fileName), buffer);
        entry.photo = `personal/${fileName}`;
        keptFiles.add(fileName);
        photoCount += 1;
        photoBytes += buffer.length;
      }
    } else if (/^personal\/[\w.-]+$/i.test(photo)) {
      const fileName = photo.slice('personal/'.length);
      const existing = path.join(PHOTO_DIR, fileName);
      if (fs.existsSync(existing)) {
        entry.photo = photo;
        keptFiles.add(fileName);
        photoCount += 1;
        photoBytes += fs.statSync(existing).size;
      }
    } else if (/^https?:\/\//i.test(photo)) {
      entry.photo = photo;
      photoCount += 1;
    }
  }
  memoriesOut.push(entry);
}

// 清掉上一次留下的、这次没用到的旧合照。
if (fs.existsSync(PHOTO_DIR)) {
  for (const name of fs.readdirSync(PHOTO_DIR)) {
    if (!keptFiles.has(name)) fs.rmSync(path.join(PHOTO_DIR, name), { recursive: true, force: true });
  }
  if (fs.readdirSync(PHOTO_DIR).length === 0) fs.rmSync(PHOTO_DIR, { recursive: true, force: true });
}
if (memoriesOut.some((entry) => Object.keys(entry).length > 0)) {
  output.memories = memoriesOut;
}

fs.writeFileSync(DATA_FILE, `${JSON.stringify(output, null, 2)}\n`, 'utf8');

console.log(`已写入专属定制（来源：${input}）`);
console.log(`  给他的称呼：${output.hisName || '（保持默认）'}`);
console.log(`  你的署名：  ${output.myName || '（保持默认）'}`);
console.log(`  信正文：    ${letter ? `${letter.length} 字` : '（保持默认）'}`);
console.log(`  合照：      ${photoCount} 张${photoCount ? `（约 ${(photoBytes / 1024).toFixed(0)} KB）` : ''}`);
