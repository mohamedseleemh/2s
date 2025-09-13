"use client"

import { useState, useEffect } from 'react'
import { Star, Heart, ShoppingCart, Award, Clock, Users, Sparkles, Gift } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { useCart, useNotifications } from '@/store/useStore'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const { addItem } = useCart()
  const { addNotification } = useNotifications()

  const handleOrderNow = () => {
    const product = {
      id: '1',
      name: 'سيروم كيكة بفيتامين E',
      price: 350,
      image: '/serum-product.svg',
      quantity: 1
    }
    
    addItem(product)
    addNotification({
      type: 'success',
      title: 'نجح!',
      message: 'تم إضافة المنتج إلى السلة بنجاح!',
      timestamp: new Date()
    })
  }

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50 pt-20 pb-16 section-padding overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-200 rounded-full opacity-30 animate-pulse-gentle"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-200 rounded-full opacity-40 animate-spin-slow"></div>
        <div className="absolute bottom-32 left-20 w-20 h-20 bg-amber-200 rounded-full opacity-35 animate-bounce-slow"></div>
        <div className="absolute top-60 left-1/3 w-16 h-16 bg-rose-300 rounded-full opacity-20 animate-twinkle"></div>
        <div className="absolute bottom-20 right-1/4 w-12 h-12 bg-purple-300 rounded-full opacity-25 animate-pulse-gentle"></div>
      </div>
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gradient-to-r from-rose-100 to-purple-100 dark:from-rose-900 dark:to-purple-900 px-6 py-3 rounded-full animate-pulse-gentle shadow-lg border border-rose-200">
              <Sparkles className="w-5 h-5 text-rose-500 dark:text-rose-400 animate-spin-slow" />
              <span className="text-sm font-medium text-rose-700 dark:text-rose-300">
                منتج حصري ومميز ✨
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white font-display leading-tight">
                <span className="bg-gradient-to-r from-rose-500 via-purple-500 to-gold-500 bg-clip-text text-transparent">
                  سين
                </span>
                <br />
                <span className="text-gray-800 dark:text-white">للجمال الطبيعي 💖</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                اكتشفي سر الجمال الطبيعي مع منتجنا الثوري المصمم خصيصاً لإبراز جمالك الفريد والساحر 🌸
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-rose-500 rounded-full flex items-center justify-center shadow-md">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">طبيعي 100% 🌿</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">آمن للاستخدام 🛡️</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-gold-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-gold-400 to-gold-500 rounded-full flex items-center justify-center shadow-md">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">نتائج سريعة ⚡</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/90 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center shadow-md">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">محبوب عالمياً 💕</span>
              </div>
            </div>

            {/* Price & Rating */}
            <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all duration-300">
              <div>
                <div className="flex items-center space-x-1 rtl:space-x-reverse mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400 animate-twinkle" style={{animationDelay: `${i * 0.1}s`}} />
                  ))}
                  <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">(4.9/5) ⭐</span>
                </div>
                <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
                  <span className="text-3xl font-bold text-rose-600 dark:text-rose-400 animate-number-glow">350</span>
                  <span className="text-lg text-gray-600 dark:text-gray-400">جنيهًا مصريًا</span>
                  <span className="text-sm line-through text-gray-400">450 جنيهًا</span>
                </div>
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Gift className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <p className="text-sm text-rose-600 dark:text-rose-400 font-medium">وفر 100 جنيهًا! 💖</p>
                </div>
              </div>
              
              <Button 
                onClick={handleOrderNow}
                variant="gradient"
                size="xl"
                leftIcon={<ShoppingCart className="h-6 w-6" />}
                className="text-lg font-bold bg-gradient-to-r from-rose-500 via-purple-500 to-gold-500 hover:from-rose-600 hover:via-purple-600 hover:to-gold-600 px-10 py-5 rounded-2xl shadow-xl hover:shadow-2xl"
              >
                اطلب الآن 💕
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 pt-6 border-t border-rose-100">
              <div className="flex items-center gap-2 bg-rose-50 px-3 py-2 rounded-full">
                <div className="w-3 h-3 bg-rose-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">متوفر الآن 🌸</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-full">
                <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">توصيل مجاني 🚚</span>
              </div>
              <div className="flex items-center gap-2 bg-gold-50 px-3 py-2 rounded-full">
                <div className="w-3 h-3 bg-gold-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">ضمان الجودة ✨</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`relative ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Main product image */}
              <div className="relative z-10 bg-gradient-to-br from-white to-rose-50 rounded-3xl p-8 shadow-2xl border border-rose-100">
                <Image
                  src="/serum-product.svg"
                  alt="منتج سين للجمال"
                  width={400}
                  height={400}
                  className="w-full h-auto object-cover rounded-2xl"
                  priority
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-18 h-18 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center shadow-xl animate-bounce-slow">
                <Heart className="w-10 h-10 text-white fill-current" />
              </div>

              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-white to-purple-50 rounded-2xl p-4 shadow-xl border border-purple-100">
                <div className="flex items-center gap-2">
                  <div className="flex text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">4.9 ⭐</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">+1000 تقييم 💕</p>
              </div>

              {/* Background decorations */}
              <div className="absolute -top-8 -left-8 w-28 h-28 bg-gradient-to-r from-purple-200 to-rose-200 rounded-full opacity-60 animate-pulse-gentle"></div>
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-r from-rose-200 to-gold-200 rounded-full opacity-50 animate-spin-slow"></div>
              <div className="absolute top-1/2 -right-12 w-16 h-16 bg-gradient-to-r from-gold-200 to-purple-200 rounded-full opacity-40 animate-twinkle"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero