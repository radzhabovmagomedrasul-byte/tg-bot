# Установка Telegram Mini App
# PowerShell скрипт для автоматической установки

param(
    [switch]$Force,
    [switch]$SkipNodeCheck
)

# Настройка кодировки для корректного отображения русского текста
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Установка Telegram Mini App" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Функция для проверки наличия команды
function Test-Command($cmdname) {
    return [bool](Get-Command -Name $cmdname -ErrorAction SilentlyContinue)
}

# Функция для получения версии
function Get-CommandVersion($cmdname) {
    try {
        $version = & $cmdname --version 2>$null
        return $version.Trim()
    }
    catch {
        return $null
    }
}

# Проверка Node.js
Write-Host "[1/5] Проверка Node.js..." -ForegroundColor Yellow
if (-not $SkipNodeCheck) {
    if (-not (Test-Command "node")) {
        Write-Host "❌ Node.js не найден!" -ForegroundColor Red
        Write-Host ""
        Write-Host "Пожалуйста, установите Node.js с официального сайта:" -ForegroundColor Yellow
        Write-Host "https://nodejs.org/" -ForegroundColor Blue
        Write-Host ""
        Write-Host "После установки Node.js запустите этот скрипт снова." -ForegroundColor Yellow
        Read-Host "Нажмите Enter для выхода"
        exit 1
    }
    
    $nodeVersion = Get-CommandVersion "node"
    Write-Host "✅ Node.js найден: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "⚠️  Проверка Node.js пропущена" -ForegroundColor Yellow
}

# Проверка npm
Write-Host ""
Write-Host "[2/5] Проверка npm..." -ForegroundColor Yellow
if (-not (Test-Command "npm")) {
    Write-Host "❌ npm не найден!" -ForegroundColor Red
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

$npmVersion = Get-CommandVersion "npm"
Write-Host "✅ npm найден: $npmVersion" -ForegroundColor Green

# Очистка кэша npm
Write-Host ""
Write-Host "[3/5] Очистка кэша npm..." -ForegroundColor Yellow
try {
    npm cache clean --force
    Write-Host "✅ Кэш очищен" -ForegroundColor Green
}
catch {
    Write-Host "⚠️  Не удалось очистить кэш, продолжаем..." -ForegroundColor Yellow
}

# Удаление node_modules если существует и принудительная установка
if ($Force -and (Test-Path "node_modules")) {
    Write-Host ""
    Write-Host "[3.5/5] Удаление старых зависимостей..." -ForegroundColor Yellow
    try {
        Remove-Item -Recurse -Force "node_modules"
        Write-Host "✅ Старые зависимости удалены" -ForegroundColor Green
    }
    catch {
        Write-Host "⚠️  Не удалось удалить node_modules" -ForegroundColor Yellow
    }
}

# Установка зависимостей
Write-Host ""
Write-Host "[4/5] Установка зависимостей..." -ForegroundColor Yellow
Write-Host "Это может занять несколько минут..." -ForegroundColor Gray

try {
    $installProcess = Start-Process -FilePath "npm" -ArgumentList "install" -Wait -PassThru -NoNewWindow
    if ($installProcess.ExitCode -ne 0) {
        throw "Ошибка установки"
    }
    Write-Host "✅ Зависимости установлены" -ForegroundColor Green
}
catch {
    Write-Host "❌ Ошибка при установке зависимостей!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Попробуйте следующие команды:" -ForegroundColor Yellow
    Write-Host "npm cache clean --force" -ForegroundColor Blue
    Write-Host "npm install" -ForegroundColor Blue
    Read-Host "Нажмите Enter для выхода"
    exit 1
}

# Проверка установки
Write-Host ""
Write-Host "[5/5] Проверка установки..." -ForegroundColor Yellow
try {
    $buildProcess = Start-Process -FilePath "npm" -ArgumentList "run", "build" -Wait -PassThru -NoNewWindow
    if ($buildProcess.ExitCode -eq 0) {
        Write-Host "✅ Проект успешно собирается" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Предупреждение: Ошибка при сборке проекта" -ForegroundColor Yellow
        Write-Host "Это может быть нормально для первого запуска" -ForegroundColor Gray
    }
}
catch {
    Write-Host "⚠️  Не удалось проверить сборку проекта" -ForegroundColor Yellow
}

# Создание файла запуска
Write-Host ""
Write-Host "Создание файлов для быстрого запуска..." -ForegroundColor Yellow

# Создание bat файла для запуска dev сервера
$devContent = @"
@echo off
chcp 65001 >nul
echo Запуск Telegram Mini App в режиме разработки...
npm run dev
pause
"@
$devContent | Out-File -FilePath "start-dev.bat" -Encoding UTF8

# Создание bat файла для сборки
$buildContent = @"
@echo off
chcp 65001 >nul
echo Сборка Telegram Mini App...
npm run build
echo.
echo Сборка завершена! Для просмотра используйте: npm run preview
pause
"@
$buildContent | Out-File -FilePath "build.bat" -Encoding UTF8

Write-Host "✅ Файлы для быстрого запуска созданы" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   ✅ Установка завершена!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Для запуска проекта используйте:" -ForegroundColor Yellow
Write-Host "  npm run dev" -ForegroundColor Blue
Write-Host "  или запустите файл: start-dev.bat" -ForegroundColor Blue
Write-Host ""
Write-Host "Для сборки проекта используйте:" -ForegroundColor Yellow
Write-Host "  npm run build" -ForegroundColor Blue
Write-Host "  или запустите файл: build.bat" -ForegroundColor Blue
Write-Host ""
Write-Host "Для просмотра собранного проекта:" -ForegroundColor Yellow
Write-Host "  npm run preview" -ForegroundColor Blue
Write-Host ""
Write-Host "Нажмите любую клавишу для выхода..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
