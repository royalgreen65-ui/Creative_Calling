export function PrayerRequest() {
  return (
    <section class="py-16 bg-gradient-to-br from-[var(--bg-main)] to-[var(--bg-secondary)]">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">Prayer Requests</h2>
          <p class="text-xl text-muted-custom mb-8">
            Share your heart with us. We believe in the power of prayer and would be honored to pray with you.
          </p>
          
          <div class="card-custom p-8 mb-8">
            <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
              <p class="font-semibold mb-2 text-muted-custom">Matthew 18:20</p>
              <p class="text-lg italic mb-4 font-serif text-[var(--accent)]">
                "For where two or three gather in my name, there am I with them."
              </p>
            </div>
            
            <p class="text-lg text-muted-custom mb-8">
              Whether you're facing a challenge, celebrating a blessing, or simply need someone to join you in conversation 
              with the Father, we're here to pray with you. Your requests are kept completely confidential.
            </p>
            
            <a 
              href="/prayer-request" 
              class="btn-custom text-lg px-8 py-4 inline-block"
            >
              Submit a Prayer Request
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}