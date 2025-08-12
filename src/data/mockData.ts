import { Expense, Category } from '../types';

export const mockCategories: Category[] = [
  {
    id: 1,
    name: 'Продукты',
    color: '#10B981',
    icon: '🛒',
    isDefault: true
  },
  {
    id: 2,
    name: 'Транспорт',
    color: '#3B82F6',
    icon: '🚗',
    isDefault: true
  },
  {
    id: 3,
    name: 'Развлечения',
    color: '#8B5CF6',
    icon: '🎮',
    isDefault: true
  },
  {
    id: 4,
    name: 'Здоровье',
    color: '#EF4444',
    icon: '💊',
    isDefault: true
  },
  {
    id: 5,
    name: 'Зарплата',
    color: '#10B981',
    icon: '💰',
    isDefault: true
  },
  {
    id: 6,
    name: 'Фриланс',
    color: '#F59E0B',
    icon: '💻',
    isDefault: true
  }
];

export const mockExpenses: Expense[] = [
  {
    id: 1,
    title: 'Продукты в магазине',
    amount: 2500.50,
    category: 'Продукты',
    date: '2024-01-15T10:30:00',
    type: 'expense'
  },
  {
    id: 2,
    title: 'Зарплата',
    amount: 75000.00,
    category: 'Зарплата',
    date: '2024-01-15T09:00:00',
    type: 'income'
  },
  {
    id: 3,
    title: 'Такси',
    amount: 350.00,
    category: 'Транспорт',
    date: '2024-01-14T18:45:00',
    type: 'expense'
  },
  {
    id: 4,
    title: 'Кино',
    amount: 800.00,
    category: 'Развлечения',
    date: '2024-01-14T20:00:00',
    type: 'expense'
  },
  {
    id: 5,
    title: 'Фриланс проект',
    amount: 15000.00,
    category: 'Фриланс',
    date: '2024-01-13T16:30:00',
    type: 'income'
  },
  {
    id: 6,
    title: 'Аптека',
    amount: 1200.00,
    category: 'Здоровье',
    date: '2024-01-13T14:20:00',
    type: 'expense'
  },
  {
    id: 7,
    title: 'Продукты',
    amount: 1800.00,
    category: 'Продукты',
    date: '2024-01-12T12:15:00',
    type: 'expense'
  },
  {
    id: 8,
    title: 'Метро',
    amount: 50.00,
    category: 'Транспорт',
    date: '2024-01-12T08:30:00',
    type: 'expense'
  }
];





