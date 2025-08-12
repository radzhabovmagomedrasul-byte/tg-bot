@echo off
chcp 65001 >nul
echo ========================================
echo    Сборка Telegram Mini App
echo ========================================
echo.
echo Сборка проекта...
npm run build
echo.
if %errorlevel% equ 0 (
    echo ✅ Сборка завершена успешно!
    echo.
    echo Собранные файлы находятся в папке: dist/
    echo.
    echo Для просмотра собранного проекта используйте:
    echo   npm run preview
    echo   или запустите файл: preview.bat
) else (
    echo ❌ Ошибка при сборке проекта!
)
echo.
pause
