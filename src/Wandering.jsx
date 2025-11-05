export function Wandering() {
  return (
    <div class="min-h-screen py-16">
      <div class="container mx-auto px-4 max-w-4xl">
        <div class="mb-8">
          <a href="/" class="inline-flex items-center text-[var(--accent)] hover:text-[var(--text-main)] transition-colors font-medium">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mr-2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </a>
        </div>
        
        <header class="text-center py-12">
          <h1 class="text-5xl md:text-6xl font-bold mb-6">A Word on Wandering</h1>
          <p class="text-xl text-muted-custom mb-8">On the subtle danger of trusting ourselves more than God.</p>
        </header>

        <main class="prose prose-lg max-w-none">
          <div class="card-custom p-8 mb-8">
            <div class="mb-8">
              <h3 class="text-2xl font-semibold mb-6 text-accent">Scripture Speaks</h3>
              
              <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="font-semibold mb-2 text-muted-custom">Proverbs 3:5–6</p>
                <blockquote class="text-lg italic mb-4 font-serif">
                  "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to Him, and He will make your paths straight."
                </blockquote>
              </div>
              
              <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="font-semibold mb-2 text-muted-custom">Isaiah 30:15</p>
                <blockquote class="text-lg italic mb-4 font-serif">
                  "In repentance and rest is your salvation, in quietness and trust is your strength, but you would have none of it."
                </blockquote>
              </div>
            </div>

            <div class="mb-8">
              <h3 class="text-2xl font-semibold mb-6 text-accent">The Story</h3>
              <p class="mb-6 text-lg leading-relaxed">
                2 Chronicles 26 tells the story of King Uzziah, who was blessed by God and became powerful. But when he grew strong, his pride led him to enter the temple unlawfully, and God struck him with leprosy. His downfall came not from weakness—but from strength without submission.
              </p>
            </div>

            <div class="mb-8">
              <h3 class="text-2xl font-semibold mb-6 text-accent">Reflection</h3>
              <div class="grid md:grid-cols-3 gap-6 mb-8">
                <div class="card-custom p-6 text-center">
                  <h4 class="text-lg font-semibold mb-3">Leaders</h4>
                  <p class="text-muted-custom">Are we building platforms or altars?</p>
                </div>
                <div class="card-custom p-6 text-center">
                  <h4 class="text-lg font-semibold mb-3">Worship Teams</h4>
                  <p class="text-muted-custom">Are we performing or ministering?</p>
                </div>
                <div class="card-custom p-6 text-center">
                  <h4 class="text-lg font-semibold mb-3">Congregations</h4>
                  <p class="text-muted-custom">Are we consuming or communing?</p>
                </div>
              </div>

              <p class="text-xl text-center mb-8 font-medium">
                Let us return to the posture of repentance and rest. Let us trade self-exaltation for God-dependence.
              </p>

              <div class="text-center p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="text-lg italic text-muted-custom">
                  "Lord, forgive us for trusting in our own strength. Teach us to rest in You, to lead with humility, and to serve with surrendered hearts. May Your power be made perfect in our weakness."
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}