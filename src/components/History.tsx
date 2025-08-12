import { Search, Filter, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { useState, useMemo, useCallback } from 'react';

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense';
}

interface Category {
  id: number;
  name: string;
  color: string;
  icon: string;
  isDefault: boolean;
}

interface HistoryProps {
  expenses: Expense[];
  categories: Category[];
}

export function History({ expenses, categories }: HistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');

  // Мемоизация для оптимизации производительности
  const categoryNames = useMemo(() => 
    [...new Set(expenses.map(e => e.category))], 
    [expenses]
  );

  const filteredExpenses = useMemo(() => 
    expenses.filter(expense => {
      const matchesSearch = expense.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || expense.category === filterCategory;
      const matchesType = filterType === 'all' || expense.type === filterType;
      
      return matchesSearch && matchesCategory && matchesType;
    }), 
    [expenses, searchTerm, filterCategory, filterType]
  );

  const groupedExpenses = useMemo(() => 
    filteredExpenses.reduce((groups, expense) => {
      const date = expense.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(expense);
      return groups;
    }, {} as Record<string, Expense[]>), 
    [filteredExpenses]
  );

  const sortedDates = useMemo(() => 
    Object.keys(groupedExpenses).sort((a, b) => new Date(b).getTime() - new Date(a).getTime()), 
    [groupedExpenses]
  );

  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Сегодня';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Вчера';
    } else {
      return date.toLocaleDateString('ru-RU', { month: 'short', day: 'numeric' });
    }
  }, []);

  const getCategoryInfo = useCallback((categoryName: string) => {
    return categories.find(c => c.name === categoryName) || {
      color: '#6B7280',
      icon: '📊'
    };
  }, [categories]);

  // Статистика
  const stats = useMemo(() => {
    const total = filteredExpenses.length;
    const income = filteredExpenses
      .filter(e => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const expense = filteredExpenses
      .filter(e => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    
    return { total, income, expense };
  }, [filteredExpenses]);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Поиск и фильтры */}
      <div className="bg-card p-4 rounded-xl border border-border shadow-sm transition-all duration-300">
        <div className="space-y-3">
          {/* Поиск */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Поиск транзакций..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Фильтры */}
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex-1 py-2 px-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all duration-200"
            >
              <option value="all">Все типы</option>
              <option value="income">Доходы</option>
              <option value="expense">Расходы</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="flex-1 py-2 px-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all duration-200"
            >
              <option value="all">Все категории</option>
              {categoryNames.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Сводка */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card p-3 rounded-xl border border-border text-center shadow-sm transition-all duration-300 hover:shadow-md">
          <p className="text-muted-foreground text-xs mb-1">Всего</p>
          <p className="font-bold text-card-foreground">{stats.total}</p>
        </div>
        <div className="bg-card p-3 rounded-xl border border-border text-center shadow-sm transition-all duration-300 hover:shadow-md">
          <p className="text-muted-foreground text-xs mb-1">Доходы</p>
          <p className="font-bold text-green-600 dark:text-green-400">
            {stats.income.toFixed(2)} ₽
          </p>
        </div>
        <div className="bg-card p-3 rounded-xl border border-border text-center shadow-sm transition-all duration-300 hover:shadow-md">
          <p className="text-muted-foreground text-xs mb-1">Расходы</p>
          <p className="font-bold text-red-600 dark:text-red-400">
            {stats.expense.toFixed(2)} ₽
          </p>
        </div>
      </div>

      {/* История транзакций */}
      <div className="space-y-4">
        {sortedDates.length === 0 ? (
          <div className="bg-card p-8 rounded-xl border border-border text-center shadow-sm transition-all duration-300">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Транзакции не найдены</p>
            <p className="text-muted-foreground text-sm">Попробуйте изменить параметры поиска или фильтры</p>
          </div>
        ) : (
          sortedDates.map((date, index) => (
            <div 
              key={date} 
              className="bg-card rounded-xl border border-border shadow-sm transition-all duration-300 hover:shadow-md animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-3 border-b border-border">
                <h3 className="font-medium text-card-foreground">{formatDate(date)}</h3>
                <p className="text-muted-foreground text-xs">
                  {groupedExpenses[date].length} транзакци{groupedExpenses[date].length === 1 ? 'я' : 
                  groupedExpenses[date].length < 5 ? 'и' : 'й'}
                </p>
              </div>
              
              <div className="p-3 space-y-3">
                {groupedExpenses[date].map((expense) => {
                  const categoryInfo = getCategoryInfo(expense.category);
                  return (
                    <div key={expense.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-all duration-200">
                      <div 
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
                        style={{ backgroundColor: categoryInfo.color + '20' }}
                      >
                        <span className="text-sm">{categoryInfo.icon}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-card-foreground truncate">{expense.title}</p>
                        <p className="text-muted-foreground text-sm">{expense.category}</p>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <p className={`font-bold transition-all duration-200 ${
                          expense.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {expense.type === 'income' ? '+' : '-'}{expense.amount.toFixed(2)} ₽
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {new Date(expense.date).toLocaleTimeString('ru-RU', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



