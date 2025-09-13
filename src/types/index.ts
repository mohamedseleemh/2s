/**
 * ملف الأنواع الرئيسي للمشروع
 * يحتوي على جميع الأنواع والواجهات المستخدمة في التطبيق
 */

// أنواع المنتجات
export interface Product {
  id: string
  name: string
  price: number
  image: string
  description?: string
  category?: string
  ingredients?: string[]
  benefits?: string[]
  inStock?: boolean
}

// أنواع عربة التسوق
export interface CartItem extends Product {
  quantity: number
}

export interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

// أنواع المستخدم
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: Address
  preferences?: UserPreferences
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  language: 'ar' | 'en'
  notifications: boolean
}

// أنواع الإشعارات
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  timestamp: Date
}

// أنواع الطلبات
export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  paymentMethod: PaymentMethod
  createdAt: Date
  updatedAt: Date
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type PaymentMethod = 
  | 'cash_on_delivery'
  | 'credit_card'
  | 'bank_transfer'
  | 'digital_wallet'

// أنواع النماذج
export interface ContactForm {
  name: string
  email: string
  phone?: string
  message: string
}

export interface CheckoutForm {
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  shippingAddress: Address
  paymentMethod: PaymentMethod
  notes?: string
}

// أنواع API
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// أنواع المكونات
export interface ComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface ButtonProps extends ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
}

export interface ModalProps extends ComponentProps {
  isOpen: boolean
  onClose: () => void
  title?: string
}

// أنواع التحليلات
export interface AnalyticsEvent {
  name: string
  properties?: Record<string, any>
  timestamp: Date
}

export interface PageView {
  page: string
  referrer?: string
  timestamp: Date
}