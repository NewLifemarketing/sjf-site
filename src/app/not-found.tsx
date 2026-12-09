import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-navy px-6 text-center text-white">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-2 text-4xl">That page took a rest day.</h1>
        <p className="mt-4 text-white/70">Let’s get you back on track.</p>
        <Link href="/" className="btn btn-outline mt-8 text-white">Back to home</Link>
      </div>
    </main>
  )
}
