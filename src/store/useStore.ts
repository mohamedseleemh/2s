import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product, CartItem, User, Notification } from '@/types'

// Cart Store
interface CartStore {
  items: CartItem[]
  total: number
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getItemCount: () => number
}

export const useCart = create<CartStore>()(persist(
  (set, get) => ({
    items: [],
    total: 0,
    
    addItem: (product: Product, quantity = 1) => {
      const items = get().items
      const existingItem = items.find(item => item.id === product.id)
      
      if (existingItem) {
        set({
          items: items.map(item => 
            item.id === product.id 
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        })
      } else {
        set({
          items: [...items, { ...product, quantity }]
        })
      }
      
      // Update total
      const newItems = get().items
      const newTotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      set({ total: newTotal })
    },
    
    removeItem: (productId: string) => {
      const items = get().items.filter(item => item.id !== productId)
      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      set({ items, total })
    },
    
    updateQuantity: (productId: string, quantity: number) => {
      if (quantity <= 0) {
        get().removeItem(productId)
        return
      }
      
      const items = get().items.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      set({ items, total })
    },
    
    clearCart: () => set({ items: [], total: 0 }),
    
    getItemCount: () => {
      return get().items.reduce((count, item) => count + item.quantity, 0)
    }
  }),
  {
    name: 'cart-storage'
  }
))

// User Store
interface UserStore {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

export const useUser = create<UserStore>()(persist(
  (set, get) => ({
    user: null,
    isAuthenticated: false,
    
    login: (user: User) => {
      set({ user, isAuthenticated: true })
    },
    
    logout: () => {
      set({ user: null, isAuthenticated: false })
    },
    
    updateProfile: (updates: Partial<User>) => {
      const currentUser = get().user
      if (currentUser) {
        set({ user: { ...currentUser, ...updates } })
      }
    }
  }),
  {
    name: 'user-storage'
  }
))

// Notifications Store
interface NotificationStore {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
}

export const useNotifications = create<NotificationStore>()(
  (set, get) => ({
    notifications: [],
    
    addNotification: (notification) => {
      const id = Math.random().toString(36).substr(2, 9)
      const newNotification = { ...notification, id }
      
      set({ 
        notifications: [...get().notifications, newNotification] 
      })
      
      // Auto remove after duration
      if (notification.duration !== 0) {
        setTimeout(() => {
          get().removeNotification(id)
        }, notification.duration || 5000)
      }
    },
    
    removeNotification: (id: string) => {
      set({ 
        notifications: get().notifications.filter(n => n.id !== id) 
      })
    },
    
    clearNotifications: () => set({ notifications: [] })
  })
)

// UI Store
interface UIStore {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  loading: boolean
  toggleTheme: () => void
  setSidebarOpen: (open: boolean) => void
  setLoading: (loading: boolean) => void
}

export const useUI = create<UIStore>()(persist(
  (set, get) => ({
    theme: 'light',
    sidebarOpen: false,
    loading: false,
    
    toggleTheme: () => {
      set({ theme: get().theme === 'light' ? 'dark' : 'light' })
    },
    
    setSidebarOpen: (open: boolean) => {
      set({ sidebarOpen: open })
    },
    
    setLoading: (loading: boolean) => {
      set({ loading })
    }
  }),
  {
    name: 'ui-storage'
  }
))