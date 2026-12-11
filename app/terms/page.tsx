import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Terms & Conditions — Luxury Painting Services' }

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#102333] px-6 py-24 text-white sm:px-12 md:px-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl font-black tracking-tight sm:text-4xl">Terms &amp; Conditions</h1>
        <span className="mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
        <p className="mt-6 leading-relaxed text-gray-300">
          This is a placeholder terms page. Replace this content with your actual terms &amp; conditions before publishing.
        </p>
      </div>
    </main>
  )
}
