import Link from 'next/link'

export const Footer = () => {
  return (
    <footer className="bg-cream py-6 px-6">
      <div className="container mx-auto text-center text-stone-600">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} MyStory. All Rights Reserved.
        </p>
        <div className="mt-2 space-x-4 text-sm">
          <Link href="/terms" className="hover:text-amber-700">
            利用規約
          </Link>
          <Link href="/privacy" className="hover:text-amber-700">
            プライバシーポリシー
          </Link>
        </div>
      </div>
    </footer>
  )
}
