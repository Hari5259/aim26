@echo off
cd /d c:\Users\HP\OneDrive\Desktop\aimui

echo Creating folder structure...
mkdir src 2>nul
mkdir src\components 2>nul
mkdir src\components\common 2>nul
mkdir src\components\workflow 2>nul
mkdir src\components\chat 2>nul
mkdir src\components\knowledge 2>nul
mkdir src\pages 2>nul
mkdir src\services 2>nul
mkdir src\layouts 2>nul
mkdir src\hooks 2>nul
mkdir src\assets 2>nul

echo Installing dependencies...
call npm install

echo.
echo Running file generator...
node generate-files.js

echo.
echo Setup complete! Run: npm run dev
pause
