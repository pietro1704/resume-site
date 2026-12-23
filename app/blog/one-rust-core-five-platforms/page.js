export const metadata = {
  title: "One Rust core, five platforms: how I share an audiobook engine across Swift, Flutter and the web — Pietro Pugliesi",
  description: "I build an open-source app that turns EPUB and PDF books into MP3 audiobooks using local neural text-to-speech. It runs on iOS, iPadOS, macOS, Android, Linux and Windows, and it has a web client too. ",
}

export default function Article() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <a href="/blog/" className="text-sm underline">&larr; Blog</a>
      <h1 className="text-4xl font-bold mt-6 mb-6">One Rust core, five platforms: how I share an audiobook engine across Swift, Flutter and the web</h1>
      <p className="my-4 leading-relaxed">I build an open-source app that turns EPUB and PDF books into MP3 audiobooks using local neural text-to-speech. It runs on iOS, iPadOS, macOS, Android, Linux and Windows, and it has a web client too. The interesting part isn't the UI. It's that every one of those clients runs the exact same conversion code.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">The problem with one converter per platform</h2>
      <p className="my-4 leading-relaxed">My first versions had a backend service doing the conversion and thin clients talking to it. That works until you want offline use, privacy, or a free app with no server bill. It also tempts you to write a second implementation "just for iOS" or "just for the web." Two implementations drift, and then the same book sounds different on your phone and your laptop.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">The rule: one conversion core, embedded locally</h2>
      <p className="my-4 leading-relaxed">I set a hard architecture rule: all clients must convert through the same shared Rust code. The apps embed it and call it in-process. There is no required backend service, and no platform-specific converter.</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li><strong>Rust core:</strong> it owns the job lifecycle, progress, chapter artifacts, cancellation, errors and manifests.</li>
      <li><strong>Native Apple apps:</strong> Swift/SwiftUI call the core through an FFI layer.</li>
      <li><strong>Flutter (Linux, Windows, Android):</strong> Dart calls the same core through bindings.</li>
      <li><strong>Web:</strong> a Rails (Hotwire) client runs Rust compiled to WebAssembly in the browser.</li>
      </ul>
      <p className="my-4 leading-relaxed">The UI stays native to each platform. The behavior stays identical.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Model-agnostic on purpose</h2>
      <p className="my-4 leading-relaxed">The Rust boundary doesn't care which voice model you use. An installed offline model (Piper) or an online provider can be selected as configuration, without changing the client contract. That also means clients never need to know how audio gets made, only what the core reports back.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Why this was worth it</h2>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li><strong>One place to fix bugs.</strong> A fix in chapter parsing helps every platform at once.</li>
      <li><strong>Consistent output.</strong> The same book produces the same chapters and the same audio rules everywhere.</li>
      <li><strong>Offline and private.</strong> Books and audio never leave the device unless you choose an online voice.</li>
      <li><strong>Honest verification.</strong> I keep migration audits that say which surfaces really use the shared core, instead of assuming a rewrite is finished.</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-10 mb-3">The costs</h2>
      <p className="my-4 leading-relaxed">Building and packaging Rust for six targets is real work: FFI boundaries, release automation for macOS, Linux, Windows and Android, and keeping binary artifacts compatible. I'd still choose it again, because the alternative is maintaining several slightly different converters.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Takeaway</h2>
      <p className="my-4 leading-relaxed">If your product needs the same non-trivial logic on many platforms, put it in one portable core and keep the UI native. Decide the rule early, write it down, and audit it, because the pressure to "just add a quick platform-specific version" never goes away.</p>
      <p className="my-4 leading-relaxed">The code is on GitHub: github.com/pietro1704/Epub-to-Mp3.</p>
    </main>
  )
}
