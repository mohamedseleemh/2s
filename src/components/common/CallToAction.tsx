"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ShoppingCart, Clock, Gift, Truck, Shield, Star } from 'lucide-react'

const CallToAction = () => {
  const router = useRouter()
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else {
          return { hours: 23, minutes: 59, seconds: 59 }
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleOrderNow = () => {
    router.push('/checkout')
  }

  const benefits = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'توصيل مجاني',
      description: 'توصيل مجاني لجميع أنحاء المملكة'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'ضمان الجودة',
      description: 'ضمان استرداد المال في حالة عدم الرضا'
    },
    {
      icon: <Gift className="w-6 h-6" />,
      title: 'هدية مجانية',
      description: 'بطاقة تهنئة مجانية مع كل طلب'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full animate-bounce-gentle"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rounded-full animate-bounce-gentle" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-32 w-12 h-12 border-2 border-white rounded-full animate-bounce-gentle" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 border-2 border-white rounded-full animate-bounce-gentle" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Offer Badge */}
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
            <Gift className="w-5 h-5" />
            <span className="font-semibold">عرض محدود - وفر 100 ريال!</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
            لا تفوت الفرصة!
          </h2>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            احصل على كيكة سندرين المميزة بسعر خاص لفترة محدودة
          </p>

          {/* Countdown Timer */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 inline-block">
            <p className="text-lg mb-4 opacity-90">ينتهي العرض خلال:</p>
            <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
              <div className="text-center">
                <div className="bg-white text-primary-700 rounded-lg p-3 min-w-[60px]">
                  <span className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
                </div>
                <p className="text-sm mt-2 opacity-75">ساعة</p>
              </div>
              <div className="text-3xl font-bold opacity-75">:</div>
              <div className="text-center">
                <div className="bg-white text-primary-700 rounded-lg p-3 min-w-[60px]">
                  <span className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                </div>
                <p className="text-sm mt-2 opacity-75">دقيقة</p>
              </div>
              <div className="text-3xl font-bold opacity-75">:</div>
              <div className="text-center">
                <div className="bg-white text-primary-700 rounded-lg p-3 min-w-[60px]">
                  <span className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                </div>
                <p className="text-sm mt-2 opacity-75">ثانية</p>
              </div>
            </div>
          </div>

          {/* Price Comparison */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg opacity-75">السعر الأصلي:</span>
              <span className="text-xl line-through opacity-75">450 جنيهًا</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">السعر الخاص:</span>
              <span className="text-3xl font-bold">350 جنيهًا مصريًا</span>
            </div>
            <div className="mt-4 p-3 bg-green-500/20 rounded-lg">
              <p className="text-green-200 font-semibold">🎉 وفر 100 جنيهًا!</p>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={handleOrderNow}
            className="bg-white text-primary-700 hover:bg-gray-100 font-bold text-xl px-12 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl mb-8 inline-flex items-center space-x-3 rtl:space-x-reverse group"
          >
            <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span>اطلب الآن واحصل على الخصم</span>
          </button>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="opacity-90">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="flex items-center justify-center space-x-8 rtl:space-x-reverse text-sm opacity-75">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>تقييم 4.9/5</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Shield className="w-4 h-4" />
                <span>دفع آمن</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Clock className="w-4 h-4" />
                <span>توصيل سريع</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction