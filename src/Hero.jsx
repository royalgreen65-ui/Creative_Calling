export function Hero() {
  return (
    <header class="text-center py-24 container mx-auto hero-header fade-in-card" role="banner">
      <div class="space-y-8">
        <h1 class="text-6xl md:text-7xl font-bold text-white font-serif leading-tight">
          Come home. <br />
          <span class="text-white">Be still.</span> <br />
          Listen.
        </h1>
        
        <p class="text-xl md:text-2xl text-gray-100 max-w-4xl mx-auto leading-relaxed font-light">
          A quiet space for spiritual reflection. Explore biblical stories, share testimonies, 
          and find resources to help you rediscover a gentle path back to God.
        </p>
        
        <div class="mt-16 max-w-md mx-auto">
          <div class="bg-black bg-opacity-30 backdrop-blur-sm p-6 rounded-lg border border-white border-opacity-20 text-white">
            <p class="text-lg font-serif italic leading-relaxed mb-2 text-center">
              "Be still, and know that I am God."
            </p>
            <cite class="text-sm opacity-80 font-medium tracking-wide block text-center">— PSALM 46:10</cite>
          </div>
        </div>
      </div>
    </header>
  );
}