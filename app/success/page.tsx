import { CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="container mx-auto px-6 py-20 text-center flex flex-col items-center justify-center">
      <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
      <h1 className="text-4xl font-bold text-stone-800">受け付けました！</h1>
      <p className="mt-4 text-lg text-stone-600 max-w-md">
        5分以内に、入力されたメールアドレス宛にPDF絵本をお届けします。少しだけお待ちください。
      </p>
      <Link
        href="/"
        className="mt-10 inline-block bg-amber-700 text-white font-bold py-3 px-8 rounded-2xl hover:bg-amber-800 transition-colors duration-300"
      >
        トップに戻る
      </Link>
    </div>
  )
}
