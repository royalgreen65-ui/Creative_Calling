const stories = [
  {
    "id": "story-1",
    "author": "Anonymous",
    "dateSubmitted": "2025-01-15T10:30:00Z",
    "dateApproved": "2025-01-15T14:45:00Z",
    "title": "Finding Peace in the Storm",
    "body": "In the midst of life's chaos, I discovered that true peace comes not from controlling circumstances, but from trusting in God's unchanging character. When everything around me was falling apart, His presence became my anchor.",
    "status": "approved",
    "scripture": "Philippians 4:7",
    "tags": ["peace", "trust", "faith"]
  },
  {
    "id": "story-2",
    "author": "Thomas",
    "dateSubmitted": "2025-10-28T11:00:00Z",
    "dateApproved": "2025-10-28T15:00:00Z",
    "title": "From Doubt to Devotion",
    "body": "I was known for my doubt. I couldn't bring myself to believe without seeing for myself. But when I finally saw the risen Lord, my doubt was washed away by a wave of undeniable truth. He met me in my skepticism and didn't turn me away. My declaration, 'My Lord and my God!' came not just from my lips, but from a heart completely transformed.",
    "status": "approved",
    "scripture": "John 20:28",
    "tags": ["doubt", "faith", "resurrection"]
  }
];

export function RealStories() {
  return (
    <div class="min-h-screen py-24 container mx-auto px-4">
      <div class="fade-in-card">
        <h1 class="text-5xl md:text-6xl font-bold text-[var(--text-main)] mb-6 text-center">Real Stories</h1>
        <p class="text-xl text-muted-custom mb-12 max-w-3xl mx-auto text-center">
          Testimonies of faith, hope, and the quiet work of grace in ordinary lives. These are real accounts from people who have experienced God's presence in their daily walk.
        </p>

      {/* Stories Grid */}
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {stories.map((story) => (
          <div key={story.id} class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-3">{story.title}</h5>
            <p class="text-muted-custom mb-4 leading-relaxed">
              {story.body}
            </p>
            <div class="flex items-center justify-between text-sm text-muted-custom">
              <span>— {story.author}</span>
              {story.scripture && <span class="italic">{story.scripture}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Share Your Story Section */}
      <div class="max-w-2xl mx-auto">
        <div class="card-custom p-8 text-center">
          <h3 class="text-2xl font-semibold mb-4">Share Your Story</h3>
          <p class="text-muted-custom mb-6">
            Has God touched your life in a special way? Share your testimony to encourage others 
            and glorify His name. All stories are reviewed before publishing.
          </p>
          
          <a 
            href="/share-story" 
            class="btn-custom inline-block"
          >
            Share My Story
          </a>
        </div>
      </div>
    </div>
  );
}