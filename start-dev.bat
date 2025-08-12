@echo off
chcp 65001 >nul
echo ========================================
echo    Запуск Telegram Mini App
echo ========================================
echo.
echo Запуск в режиме разработки...
echo Приложение будет доступно по адресу: http://localhost:3000
echo.
echo Для остановки нажмите Ctrl+C
echo.
npm run dev
pause
