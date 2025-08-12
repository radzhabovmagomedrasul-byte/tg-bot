import React, { useEffect, useState, Suspense } from 'react'
import { WebApp } from '@twa-dev/sdk'
import { History } from './components/History'
import { ThemeToggle } from './components/ThemeToggle'
import { LoadingSpinner } from './components/LoadingSpinner'
import { useTheme } from './hooks/useTheme'
import { mockExpenses, mockCategories } from './data/mockData'
import { User } from './types'
import './App.css'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [isReady, setIsReady] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    // Инициализация Telegram Web App
    WebApp.ready()
    WebApp.expand()
    
    // Получение информации о пользователе
    if (WebApp.initDataUnsafe?.user) {
      setUser(WebApp.initDataUnsafe.user)
    }
    
    // Имитация загрузки данных
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleMainButton = () => {
    WebApp.MainButton.setText('Обработка...')
    WebApp.MainButton.showProgress()
    
    // Имитация обработки
    setTimeout(() => {
      WebApp.MainButton.hideProgress()
      WebApp.MainButton.setText('Готово!')
      setTimeout(() => {
        WebApp.MainButton.hide()
      }, 2000)
    }, 2000)
  }

  const showAlert = () => {
    WebApp.showAlert('Это уведомление из Mini App!')
  }

  const showConfirm = () => {
    WebApp.showConfirm('Вы уверены, что хотите продолжить?', (confirmed: boolean) => {
      if (confirmed) {
        WebApp.showAlert('Пользователь подтвердил действие!')
      }
    })
  }

  if (!isReady) {
    return (
      <div className="twa-container bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-muted-foreground">Загрузка приложения...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="twa-container bg-background min-h-screen">
      {/* Переключатель темы */}
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      
      <header className="app-header bg-card p-4 rounded-xl shadow-sm mb-4 border border-border animate-fade-in">
        <h1 className="text-2xl font-bold text-card-foreground mb-2">Финансовый трекер</h1>
        <p className="text-muted-foreground">Отслеживайте ваши доходы и расходы</p>
        
        {user && (
          <div className="mt-3 p-3 bg-primary/10 rounded-lg animate-slide-in">
            <p className="text-sm text-primary-foreground">
              <strong>Пользователь:</strong> {user.first_name} {user.last_name}
            </p>
          </div>
        )}
      </header>

      {/* Основной контент */}
      <Suspense fallback={<LoadingSpinner />}>
        <div className="space-y-4">
          <History expenses={mockExpenses} categories={mockCategories} />
        </div>
      </Suspense>

      {/* Дополнительные действия */}
      <div className="mt-6 bg-card p-4 rounded-xl shadow-sm border border-border animate-fade-in">
        <h3 className="font-medium text-card-foreground mb-3">Действия:</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            className="twa-button transition-all duration-200 hover:scale-105" 
            onClick={handleMainButton}
          >
            Главная кнопка
          </button>
          <button 
            className="twa-button transition-all duration-200 hover:scale-105" 
            onClick={showAlert}
          >
            Уведомление
          </button>
          <button 
            className="twa-button transition-all duration-200 hover:scale-105" 
            onClick={showConfirm}
          >
            Подтверждение
          </button>
          <button 
            className="twa-button transition-all duration-200 hover:scale-105" 
            onClick={() => WebApp.close()}
          >
            Закрыть
          </button>
        </div>
      </div>

      {/* Информация о приложении */}
      <div className="mt-4 bg-card p-4 rounded-xl shadow-sm border border-border animate-fade-in">
        <h3 className="font-medium text-card-foreground mb-2">Информация о приложении:</h3>
        <div className="text-sm text-muted-foreground space-y-1">
          <p><strong>Версия:</strong> {WebApp.version}</p>
          <p><strong>Платформа:</strong> {WebApp.platform}</p>
          <p><strong>Цветовая схема:</strong> {WebApp.colorScheme}</p>
          <p><strong>Тема:</strong> {isDark ? 'Темная' : 'Светлая'}</p>
        </div>
      </div>
    </div>
  )
}

export default App
