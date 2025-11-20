import Link from 'next/link'

export const Header = () => {
  return (
    <header className="bg-cream py-4 px-6">
      <div className="container mx-auto">
        <Link href="/" className="text-2xl font-bold text-stone-800 font-serif">
          MyStory
        </Link>
      </div>
    </header>
  )
}
