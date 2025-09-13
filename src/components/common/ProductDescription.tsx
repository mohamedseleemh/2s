"use client"

import { useState } from 'react'
import { ChefHat, Leaf, Clock, Award, CheckCircle, Heart, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCart, useNotifications } from '@/store/useStore'

const ProductDescription = () => {
  const [activeTab, setActiveTab] = useState('description')
  const { addItem } = useCart()
  const { addNotification } = useNotifications()

  const handleAddToCart = () => {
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

  const ingredients = [
    { name: 'فيتامين E', icon: '💊', description: 'فيتامين E طبيعي مضاد للأكسدة' },
    { name: 'زيوت طبيعية', icon: '🌿', description: 'مزيج زيوت طبيعية مغذية' },
    { name: 'مستخلصات نباتية', icon: '🌱', description: 'مستخلصات نباتية طبيعية' },
  ]

  const features = [
    { title: 'طبيعي 100%', icon: <Leaf className="w-6 h-6" />, color: 'text-green-600' },
    { title: 'مضاد للأكسدة', icon: <Heart className="w-6 h-6" />, color: 'text-red-600' },
    { title: 'سريع الامتصاص', icon: <Clock className="w-6 h-6" />, color: 'text-orange-600' },
    { title: 'جودة مضمونة', icon: <Award className="w-6 h-6" />, color: 'text-purple-600' },
  ]



  return (
    <section id="product" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white font-display mb-6">
            تفاصيل المنتج
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            اكتشف فوائد السيروم الطبيعي لبشرة صحية ومشرقة
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            <Button
              onClick={() => setActiveTab('description')}
              variant={activeTab === 'description' ? 'gradient' : 'secondary'}
              size="lg"
            >
              الوصف
            </Button>
            <Button
              onClick={() => setActiveTab('ingredients')}
              variant={activeTab === 'ingredients' ? 'gradient' : 'secondary'}
              size="lg"
            >
              المكونات
            </Button>

          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {/* Description Tab */}
          {activeTab === 'description' && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white font-display">
                    سيروم طبيعي بفيتامين E
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                    سيروم كيكة المميز بفيتامين E يوفر تغذية عميقة للبشرة ويحميها من علامات الشيخوخة المبكرة.
                  </p>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className={feature.color}>
                          {feature.icon}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {feature.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                

              </div>
            </div>
          )}

          {/* Ingredients Tab */}
          {activeTab === 'ingredients' && (
            <div className="animate-fade-in">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white font-display mb-4">
                  مكونات طبيعية 100%
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  نختار أجود المكونات الطبيعية لضمان أفضل طعم وجودة
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="card p-6 text-center hover:scale-105 transition-transform">
                    <div className="text-4xl mb-4">{ingredient.icon}</div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {ingredient.name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      {ingredient.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}


        </div>
      </div>
    </section>
  )
}

export default ProductDescription