export const metadata = {
  title: "Making text-to-speech audiobooks pleasant to listen to: pauses, headings and footnotes — Pietro Pugliesi",
  description: "Plain TTS reads a book as one long string of sentences. It sounds like a machine reading a spreadsheet. When I built my EPUB-to-audiobook converter, most of the quality came from small structural deci",
}

export default function Article() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <a href="/blog/" className="text-sm underline">&larr; Blog</a>
      <h1 className="text-4xl font-bold mt-6 mb-6">Making text-to-speech audiobooks pleasant to listen to: pauses, headings and footnotes</h1>
      <p className="my-4 leading-relaxed">Plain TTS reads a book as one long string of sentences. It sounds like a machine reading a spreadsheet. When I built my EPUB-to-audiobook converter, most of the quality came from small structural decisions, not from the voice model.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Pauses are part of the format</h2>
      <p className="my-4 leading-relaxed">A book has paragraphs, headings and chapter ends. A listener needs silence to hear them. In my pipeline the Rust worker adds explicit digital silence at structural boundaries:</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li>a paragraph boundary: about 0.8 s (Piper voice) or 0.9 s (system voice),</li>
      <li>a heading: 1.0 s,</li>
      <li>the end of a chapter: 1.4 s.</li>
      </ul>
      <p className="my-4 leading-relaxed">I measured these with ffmpeg silencedetect and a script that verifies the totals, instead of trusting my ears alone. The chapter-end value was raised after a listening test said it needed more emphasis. Inside a paragraph, Piper already inserts short pauses after punctuation (150 ms after commas and semicolons, 300 ms after full stops).</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Footnotes: read them, but don't break the text</h2>
      <p className="my-4 leading-relaxed">Academic and religious books lean on footnotes. Ignoring them loses content, but reading them where they appear in the page can derail the sentence. My default is to read each note inline, right after its reference, wrapped in spoken markers such as "Footnote 3 ... End of footnote 3," with half a second of silence on both sides. Listeners who don't want this can switch to skip mode.</p>
      <p className="my-4 leading-relaxed">An important detail: the reader's text and the spoken text are different. Highlighting, seeking and "follow the speech" all use the original source text; the footnote narration is an extra spoken layer mapped back to the note body. Keeping those two axes separate avoided many bugs.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Chapters must survive the table of contents</h2>
      <p className="my-4 leading-relaxed">EPUBs describe structure in NCX or EPUB3 navigation files, and real books are messy. The converter keeps the hierarchy and numbers chapters (1.0, 1.1, 1.2) so a long book is navigable by ear.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Language: read the whole book</h2>
      <p className="my-4 leading-relaxed">Quotations in another language shouldn't make the voice switch for one line. The detector reads the whole book once and classifies it as monolingual, bilingual or multilingual. In a monolingual book, a foreign quotation is read with the main voice. Only real bilingual sections get a different voice.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Cache by what actually changed</h2>
      <p className="my-4 leading-relaxed">Audio is expensive to generate, so I cache it. But if I change a pause value, old audio must not be reused. So the pause policy and footnote logic are part of the cache identity (for example narration-pause-v2). Change the policy and the identity changes, and only the affected audio is regenerated.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">Takeaway</h2>
      <p className="my-4 leading-relaxed">Good TTS output is mostly about structure: silence, hierarchy, notes and language. Treat those as explicit, measurable rules and tie them to your cache keys.</p>
      <p className="my-4 leading-relaxed">Source: github.com/pietro1704/Epub-to-Mp3.</p>
    </main>
  )
}
