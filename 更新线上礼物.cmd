@echo off
chcp 65001 >nul
title 更新线上礼物
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo 没有找到 Node.js，请先安装 Node.js 后再双击本文件。
  pause
  exit /b 1
)

echo [1/2] 应用专属定制（自动查找最新的 personal.json）…
node scripts\personalize.mjs --auto
if errorlevel 1 (
  echo.
  echo 应用定制失败，已停止。请查看上面的提示。
  pause
  exit /b 1
)

echo.
echo [2/2] 构建并发布到 GitHub Pages …
call npm run deploy
if errorlevel 1 (
  echo.
  echo 发布没有成功。请检查网络，或把上面的报错发给帮你做礼物的人。
  pause
  exit /b 1
)

echo.
pause
