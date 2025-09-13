import Hero from '@/components/common/Hero'
import ProductDescription from '@/components/common/ProductDescription'
import CallToAction from '@/components/common/CallToAction'
import Header from '@/components/layout/Header'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <Hero />
      <ProductDescription />
      <CallToAction />
    </main>
  )
}