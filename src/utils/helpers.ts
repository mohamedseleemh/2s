/**
 * ملف الدوال المساعدة للمشروع
 * يحتوي على دوال مفيدة للاستخدام في جميع أنحاء التطبيق
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * دالة لدمج فئات CSS بذكاء
 * تستخدم clsx و tailwind-merge لتجنب التعارضات
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * دالة لتنسيق العملة
 * تحول الرقم إلى تنسيق عملة مع اللغة العربية
 */
export function formatCurrency(amount: number, currency: string = 'SAR'): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * دالة لتنسيق التاريخ
 * تحول التاريخ إلى تنسيق عربي مقروء
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dateObj)
}

/**
 * دالة لإنشاء معرف فريد
 * تنشئ معرف عشوائي قصير للاستخدام في العناصر
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

/**
 * دالة التأخير (Debouncing)
 * تؤخر تنفيذ الدالة حتى انتهاء فترة الانتظار
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * دالة التحكم في التكرار (Throttling)
 * تحد من عدد مرات تنفيذ الدالة في فترة زمنية محددة
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * دالة للتحقق من صحة البريد الإلكتروني
 * تتحقق من تنسيق البريد الإلكتروني باستخدام regex
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * دالة للتحقق من صحة رقم الهاتف السعودي
 * تتحقق من تنسيق رقم الهاتف السعودي
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^(\+966|966|0)?5[0-9]{8}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

/**
 * دالة لاختصار النص
 * تقطع النص إذا كان أطول من الحد المسموح وتضيف نقاط
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * دالة لجعل أول حرف كبير
 * تحول أول حرف في النص إلى حرف كبير
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Helper function for converting to slug
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}