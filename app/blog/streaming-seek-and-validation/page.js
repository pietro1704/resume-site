export const metadata = {
  title: "Streaming audio from a TTS pipeline: seek priority, validation and trustworthy caching — Pietro Pugliesi",
  description: "Converting a whole book to audio can take a long time. Nobody wants to wait for chapter 30 before hearing chapter 1. In my open-source EPUB-to-audiobook app, playback starts as soon as the first valid",
}

export default function Article() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <a href="/blog/" className="text-sm underline">&larr; Blog</a>
      <h1 className="text-4xl font-bold mt-6 mb-6">Streaming audio from a TTS pipeline: seek priority, validation and trustworthy caching</h1>
      <p className="my-4 leading-relaxed">Converting a whole book to audio can take a long time. Nobody wants to wait for chapter 30 before hearing chapter 1. In my open-source EPUB-to-audiobook app, playback starts as soon as the first validated audio exists, while the rest of the book keeps converting in the background.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Start fast, never autoplay</h2>
      <p className="my-4 leading-relaxed">Two product rules shaped the design:</p>
      <ol className="list-decimal pl-6 space-y-1 my-3">
      <li>Opening a book never starts conversion or playback by itself. Conversion starts when the listener taps Play, or when they explicitly ask to convert a book.</li>
      <li>When Play is pressed, the app asks the active screen to queue a playable chapter first, and only then starts playback.</li>
      </ol>
      <p className="my-4 leading-relaxed">This avoids the worst experiences: surprise audio and surprise battery drain.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Seeking changes the priority</h2>
      <p className="my-4 leading-relaxed">The hard problem is seeking. If someone jumps to chapter 12 while chapter 4 is being synthesized, chapter 12 is now the most important work. The pipeline handles this with a priority call that preempts the current chapter at its next segment boundary. The finished segments stay in the cache, and the preempted chapter resumes later. Background jobs pause briefly so the destination gets its first audio quickly, bounded by a timeout so nothing waits forever.</p>
      <p className="my-4 leading-relaxed">The key idea: preempt at segment boundaries, not mid-sample. You lose almost nothing, and you keep the work already done.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Validate the audio you made</h2>
      <p className="my-4 leading-relaxed">TTS can fail quietly: truncated output, a skipped passage, an engine that returns something too short. The pipeline checks words-per-minute against the text to detect truncation and retries, falling back to another engine if needed. A completed chapter is reused only after its source and provider identity match.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Cache identity is a contract</h2>
      <p className="my-4 leading-relaxed">Every cached segment carries what it was made from: source text, voice, provider, and the narration policies applied (pauses, footnotes, punctuation timing). If any of those change, the identity changes and the old audio isn't reused. It's easy to get this wrong by caching on the file name only. I treat the cache key as part of the product's correctness, not an optimization.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Verify before declaring success</h2>
      <p className="my-4 leading-relaxed">For long conversions I use a verification step that checks chapters, manifest, MP3 output and the final package before anything is called done. A conversion that "finished" without errors is not the same as a conversion that is complete and playable.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Takeaway</h2>
      <p className="my-4 leading-relaxed">For streaming generation pipelines: prioritize the user's position, preempt at safe boundaries, validate every output, and make cache identity explicit. These four rules matter more than the speed of any single model.</p>
      <p className="my-4 leading-relaxed">Project: github.com/pietro1704/Epub-to-Mp3.</p>
    </main>
  )
}
