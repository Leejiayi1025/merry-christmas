@echo off
chcp 65001 >nul
title 圣诞礼物 · 本机预览
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo 没有找到 Node.js，请先安装 Node.js 后再双击本文件。
  pause
  exit /b 1
)

if not exist "dist\index.html" (
  echo 第一次启动：正在构建礼物网站，请稍等 …
  call npm run build
  if errorlevel 1 (
    echo.
    echo 构建失败了，请把上面的报错发给帮你做礼物的人。
    pause
    exit /b 1
  )
)

node serve.mjs --open
if errorlevel 1 pause
