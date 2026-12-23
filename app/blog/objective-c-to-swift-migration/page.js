export const metadata = {
  title: "How to migrate a large Objective-C iOS app to Swift without stopping feature work — Pietro Pugliesi",
  description: "A practical, test-first approach to migrating large Objective-C iOS apps to Swift while keeping the roadmap moving.",
}

export default function Article() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      <a href="/" className="text-sm underline">&larr; Pietro Pugliesi</a>
      <h1 className="text-4xl font-bold mt-6 mb-6">How to migrate a large Objective-C iOS app to Swift without stopping feature work</h1>
      <p className="my-4 leading-relaxed">Most "Objective-C to Swift" plans die the same way: someone proposes a rewrite, the roadmap can't pause for six months, and the project is quietly shelved. I've worked on a large-scale migration in a remote-first team, and the approach that works is the opposite of a rewrite: move small, protect behavior with tests, and keep shipping.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">1. Map before you move</h2>
      <p className="my-4 leading-relaxed">Not every file deserves to move first. Rank modules by three factors:</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li><strong>Churn:</strong> how often the code changes. High-churn code benefits most from Swift's safety.</li>
      <li><strong>Risk:</strong> how bad a regression would be.</li>
      <li><strong>Coupling:</strong> how many other modules depend on it.</li>
      </ul>
      <p className="my-4 leading-relaxed">Start with leaf modules: high churn, low coupling. They give quick wins and teach the team the process before you touch the dangerous core.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">2. Tests first, then migration</h2>
      <p className="my-4 leading-relaxed">A migration without tests is a rewrite with extra steps. Before moving a module, write characterization tests: tests that record what the code does today, even if it's odd. Snapshot tests are great for UI, and plain unit tests for logic. When the Swift version passes the same tests, you have evidence, not hope.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">3. Make the boundary clean</h2>
      <p className="my-4 leading-relaxed">The seam between Objective-C and Swift is where most pain lives. A few habits help:</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li>Annotate nullability in Objective-C headers (NS_ASSUME_NONNULL_BEGIN, nullable).</li>
      <li>Use lightweight generics on collections.</li>
      <li>Use NS_SWIFT_NAME so Swift call sites read naturally.</li>
      <li>Expose narrow protocols instead of whole classes, so you can swap implementations later.</li>
      </ul>
      <p className="my-4 leading-relaxed">The goal is that Swift code doesn't have to know it is talking to legacy code.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">4. Choose a target architecture and stick with it</h2>
      <p className="my-4 leading-relaxed">Decide on the destination (for example MVVM with dependency injection) before the first PR. Otherwise every migrated screen becomes a new architecture experiment. Migrate one screen or feature at a time, and keep view models free of UIKit so they are easy to test.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">5. Keep shipping</h2>
      <ul className="list-disc pl-6 space-y-1 my-3">
      <li>Small PRs: a reviewer can understand them in 15 minutes.</li>
      <li>Feature flags for risky swaps, so you can roll back without a release.</li>
      <li>A visible progress metric (percentage of Swift, modules left) so stakeholders see the work.</li>
      <li>Don't block feature teams: agree on rules for when new code must be Swift.</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-10 mb-3">6. Use AI as an assistant, not as an authority</h2>
      <p className="my-4 leading-relaxed">AI tools (Claude Code, Cursor, Codex) are very good at mechanical translation, boilerplate and drafting tests. They are not good at knowing which behavior is intentional. My rule: the AI proposes a diff, the tests prove it, and a human reviews it. Used this way, work that used to take weeks can close in days, but only because the safety net exists.</p>
      <h2 className="text-2xl font-semibold mt-10 mb-3">7. A checklist to start Monday</h2>
      <ol className="list-decimal pl-6 space-y-1 my-3">
      <li>List modules; score churn, risk and coupling.</li>
      <li>Pick 1–2 leaf modules as a pilot.</li>
      <li>Add characterization tests.</li>
      <li>Clean up the Objective-C interface (nullability, naming).</li>
      <li>Migrate, review, ship behind a flag.</li>
      <li>Measure, adjust, repeat.</li>
      </ol>
      <hr className="my-10" />
      <p className="my-4"><em>I help teams plan and execute migrations like this: audits, roadmaps and hands-on work. Reach me on <a className="underline" href="https://linkedin.com/in/pietro-pugliesi/">LinkedIn</a> or <a className="underline" href="https://github.com/pietro1704">GitHub</a>.</em></p>
    </main>
  )
}
