export function AboutPage() {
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
          <h1 class="text-5xl md:text-6xl font-bold mb-6">About Creative Calling</h1>
          <p class="text-xl text-muted-custom mb-8">A quiet space for those who feel tired of trying so hard to be enough.</p>
        </header>

        <main class="prose prose-lg max-w-none">
          <div class="card-custom p-8 mb-12">
            <div class="prose prose-lg max-w-none text-[var(--text-main)]">
              <p class="text-lg mb-6">
                Creative Calling exists for the weary soul who has grown tired of the endless pursuit of spiritual achievement, 
                the pressure to "do more" and "be better." We believe that the Gospel is not a call to constant striving, 
                but an invitation to rest.
              </p>

              <p class="mb-6">
                In a culture that often treats faith like another area for self-improvement, we want to reclaim 
                the ancient path of stillness, humility, and rest in God's presence. We believe that in our hurried, 
                achievement-oriented culture, the most revolutionary act is simply learning to be still and listen.
              </p>

              <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="font-semibold mb-2 text-muted-custom">Psalm 46:10</p>
                <p class="text-xl italic mb-4 font-serif text-[var(--accent)]">
                  "Be still, and know that I am God."
                </p>
              </div>

              <p class="mb-6">
                Our prayer is that this space becomes a gentle invitation for you to come home. To lay down the burden 
                of performance, the pressure to be "enough," and simply rest in the knowledge that you are deeply loved 
                and fully known by the One who created you.
              </p>
            </div>
          </div>

          <div class="mb-12">
            <h2 class="text-3xl md:text-4xl font-bold mb-8 text-[var(--text-main)]">What We Offer</h2>

            <div class="grid md:grid-cols-2 gap-8 mb-12">
              <div class="card-custom p-6 text-center fade-in-card">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="mb-4 mx-auto text-[var(--accent)]" viewBox="0 0 16 16">
                  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
                  <path fill-rule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"/>
                </svg>
                <h5 class="text-xl font-semibold mb-3">Reflective Content</h5>
                <p class="text-muted-custom">
                  Thoughtful explorations of Scripture that invite contemplation rather than demanding action. 
                  Content designed to slow you down, not speed you up.
                </p>
              </div>

              <div class="card-custom p-6 text-center fade-in-card">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="mb-4 mx-auto text-[var(--accent)]" viewBox="0 0 16 16">
                  <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                  <path fill-rule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
                </svg>
                <h5 class="text-xl font-semibold mb-3">Community Stories</h5>
                <p class="text-muted-custom">
                  Real stories of God's faithfulness in ordinary lives. When we share our experiences of grace,
                  we remind each other that we are not alone in this journey.
                </p>
              </div>

              <div class="card-custom p-6 text-center fade-in-card">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="mb-4 mx-auto text-[var(--accent)]" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                </svg>
                <h5 class="text-xl font-semibold mb-3">Privacy</h5>
                <p class="text-muted-custom">
                  Your prayers and personal information stay private. We use secure, client-side processing whenever possible.
                </p>
              </div>

              <div class="card-custom p-6 text-center fade-in-card">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="mb-4 mx-auto text-[var(--accent)]" viewBox="0 0 16 16">
                  <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                </svg>
                <h5 class="text-xl font-semibold mb-3">Grace</h5>
                <p class="text-muted-custom">
                  We extend the same grace to ourselves and others that God extends to us. There are no perfect people here, 
                  only those learning to receive love.
                </p>
              </div>
            </div>
          </div>

          <div class="card-custom p-8 text-center">
            <h3 class="text-2xl font-semibold mb-4 text-[var(--accent)]">Our Heart</h3>
            <p class="text-lg mb-6 text-muted-custom">
              We believe that the most profound spiritual growth happens not through doing more, 
              but through learning to rest more deeply in God's love.
            </p>
            <div class="text-center">
              <a href="#real-stories" class="btn-custom text-lg px-8 py-3">
                Read Stories
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}