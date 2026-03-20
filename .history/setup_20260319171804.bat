@echo off
cd /d c:\Users\HP\OneDrive\Desktop\aimui

REM Create folder structure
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

echo Folders created successfully!
echo.
echo Now run: npm install
echo Then run: npm run dev
pause
