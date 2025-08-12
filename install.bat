@echo off
chcp 65001 >nul
echo ========================================
echo    Установка Telegram Mini App
echo ========================================
echo.

:: Проверка наличия Node.js
echo [1/5] Проверка Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js не найден!
    echo.
    echo Пожалуйста, установите Node.js с официального сайта:
    echo https://nodejs.org/
    echo.
    echo После установки Node.js запустите этот файл снова.
    pause
    exit /b 1
)

:: Проверка версии Node.js
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js найден: %NODE_VERSION%

:: Проверка наличия npm
echo.
echo [2/5] Проверка npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm не найден!
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm найден: %NPM_VERSION%

:: Очистка кэша npm
echo.
echo [3/5] Очистка кэша npm...
npm cache clean --force
echo ✅ Кэш очищен

:: Установка зависимостей
echo.
echo [4/5] Установка зависимостей...
echo Это может занять несколько минут...
npm install
if %errorlevel% neq 0 (
    echo ❌ Ошибка при установке зависимостей!
    echo.
    echo Попробуйте следующие команды:
    echo npm cache clean --force
    echo npm install
    pause
    exit /b 1
)
echo ✅ Зависимости установлены

:: Проверка установки
echo.
echo [5/5] Проверка установки...
npm run build >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  Предупреждение: Ошибка при сборке проекта
    echo Это может быть нормально для первого запуска
) else (
    echo ✅ Проект успешно собирается
)

echo.
echo ========================================
echo    ✅ Установка завершена!
echo ========================================
echo.
echo Для запуска проекта используйте:
echo   npm run dev
echo.
echo Для сборки проекта используйте:
echo   npm run build
echo.
echo Для просмотра собранного проекта:
echo   npm run preview
echo.
echo Нажмите любую клавишу для выхода...
pause >nul
