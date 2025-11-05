import { Card } from './Card.jsx';

export function ContentGrid() {
  return (
    <>
      {/* Videos Section */}
      <section id="videos" class="py-16 container mx-auto px-4 fade-in-card">
        <h2 class="text-4xl md:text-5xl font-bold text-[var(--text-main)] mb-6">Explore Biblical Stories</h2>
        <p class="text-xl text-muted-custom mb-12 max-w-3xl">
          Discover the profound stories and teachings that have shaped faith for generations.
        </p>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-4">Jesus Walks On Water</h5>
            <div class="aspect-video mb-4 bg-gray-900 rounded-lg">
              <iframe 
                src="https://www.youtube.com/embed/O7WWi65gb14" 
                title="Jesus Walks On Water and Saves Peter (Matthew 14)" 
                class="w-full h-full rounded-lg"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
            <p class="text-muted-custom text-sm">
              Jesus demonstrates His divine power and compassion by walking on water and saving Peter. (Matthew 14)
            </p>
          </div>

          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-4">The Healing of the Leper</h5>
            <div class="aspect-video mb-4 bg-gray-900 rounded-lg">
              <iframe 
                src="https://www.youtube.com/embed/VL8DThllZAY" 
                title="The Parable of the Prodigal Son (The Chosen)" 
                class="w-full h-full rounded-lg"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
            <p class="text-muted-custom text-sm">
              Jesus heals a leper, demonstrating His authority and compassion, and instructs him to follow the law of Moses. (Mark 1:40-45)
            </p>
          </div>

          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-4">Jesus Raises Lazarus</h5>
            <div class="aspect-video mb-4 bg-gray-900 rounded-lg">
              <iframe 
                src="https://www.youtube.com/embed/e-OXgunuz_4?si=tOVBK5VTJ5Qa1IOL" 
                title="Jesus Raises Lazarus from the Dead" 
                class="w-full h-full rounded-lg"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
            <p class="text-muted-custom text-sm">
              Jesus demonstrates His power over death by raising His friend Lazarus from the grave after four days, declaring "I am the resurrection and the life." (John 11:1-44)
            </p>
          </div>
        </div>
      </section>

      {/* Wandering Section */}
      <section id="wandering" class="py-16 container mx-auto px-4 fade-in-card">
        <div class="card-custom p-8">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">A Word on Wandering</h2>
          <p class="text-xl text-muted-custom mb-8">
            A reflection on the spiritual dangers of self-reliance and the importance of returning to a posture of rest and trust in God.
          </p>
          <button class="btn-custom" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Read More</button>
        </div>
      </section>

      {/* Testimonies Section */}
      <section id="testimonies" class="py-16 container mx-auto px-4 fade-in-card">
        <h2 class="text-4xl md:text-5xl font-bold text-[var(--text-main)] mb-6">Real Stories</h2>
        <p class="text-xl text-muted-custom mb-12">
          Accounts of redemption and the quiet work of grace in ordinary lives.
        </p>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="stories-container">
          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-3">Finding Peace in Chaos</h5>
            <p class="text-muted-custom mb-4">
              "After years of anxiety and worry, I discovered that God's peace really does surpass all understanding. 
              In the midst of job loss and uncertainty, I found rest in His promises."
            </p>
            <p class="text-sm text-muted-custom">— Sarah M.</p>
          </div>
          
          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-3">Restored Relationship</h5>
            <p class="text-muted-custom mb-4">
              "God's grace bridged the gap in my marriage when I thought it was over. 
              Learning to forgive and receive forgiveness changed everything."
            </p>
            <p class="text-sm text-muted-custom">— Michael D.</p>
          </div>
          
          <div class="card-custom p-6">
            <h5 class="text-xl font-semibold mb-3">A Father's Love</h5>
            <p class="text-muted-custom mb-4">
              "I never understood God as a loving Father until I became one myself. 
              Now I see His patience and grace in a completely new light."
            </p>
            <p class="text-sm text-muted-custom">— David L.</p>
          </div>
        </div>
      </section>
    </>
  );
}