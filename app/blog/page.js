export const metadata = { title: "Blog — Pietro Pugliesi" }

export default function Blog() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <a href="/" className="text-sm underline">&larr; Pietro Pugliesi</a>
      <h1 className="text-4xl font-bold mt-6 mb-6">Blog</h1>
      <ul className="space-y-4">
        <li><a className="underline text-lg" href="/blog/audiobook-pauses-and-footnotes/">Making text-to-speech audiobooks pleasant to listen to: pauses, headings and footnotes</a></li>
        <li><a className="underline text-lg" href="/blog/one-rust-core-five-platforms/">One Rust core, five platforms: how I share an audiobook engine across Swift, Flutter and the web</a></li>
        <li><a className="underline text-lg" href="/blog/streaming-seek-and-validation/">Streaming audio from a TTS pipeline: seek priority, validation and trustworthy caching</a></li>
      </ul>
    </main>
  )
}
