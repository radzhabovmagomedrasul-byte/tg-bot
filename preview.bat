@echo off
chcp 65001 >nul
echo ========================================
echo    Просмотр Telegram Mini App
echo ========================================
echo.
echo Запуск предварительного просмотра...
echo Приложение будет доступно по адресу: http://localhost:4173
echo.
echo Для остановки нажмите Ctrl+C
echo.
npm run preview
pause
