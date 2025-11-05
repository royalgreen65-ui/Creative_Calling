export function About() {
  return (
    <section id="about" class="py-16 container mx-auto px-4 fade-in-card">
      <div class="max-w-4xl mx-auto text-center">
        <div class="card-custom p-8">
          <h2 class="text-3xl md:text-4xl font-bold mb-6 text-[var(--text-main)]">About Creative Calling</h2>
          <p class="text-lg text-muted-custom mb-8 leading-relaxed">
            A quiet space for the weary soul who has grown tired of the endless pursuit of spiritual achievement. 
            We believe that the Gospel is not a call to constant striving, but an invitation to rest.
          </p>
          
          <div class="mb-6 p-4 bg-[var(--bg-secondary)] rounded-lg">
            <p class="text-lg italic font-serif text-[var(--accent)]">
              "Be still, and know that I am God." — Psalm 46:10
            </p>
          </div>
          
          <a href="/about" class="btn-custom text-lg px-8 py-3">
            Learn More About Us
          </a>
        </div>
      </div>
    </section>
  );
}