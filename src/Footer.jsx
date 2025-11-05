export function Footer() {
  return (
    <footer class="container mx-auto px-6 py-20">
      <div class="text-center">
        <p class="text-sm mb-4 text-[var(--text-main)]">© 2025 Creative Calling — A quiet path home</p>
        <p class="text-sm text-muted-custom mb-4">Last Updated: November 5, 2025</p>
        <p class="text-muted-custom text-sm mb-8">Made with 💝 using VS Code and Preact</p>
        
        <div class="flex justify-center flex-wrap gap-8 mb-10">
          <a href="/about" class="text-decoration-none text-sm text-muted-custom hover:text-[var(--accent)] transition-colors px-5 py-3 rounded-lg hover:bg-[var(--bg-secondary)] border border-transparent hover:border-[var(--border-primary)]">About</a>
          <a href="/share-story" class="text-decoration-none text-sm text-muted-custom hover:text-[var(--accent)] transition-colors px-5 py-3 rounded-lg hover:bg-[var(--bg-secondary)] border border-transparent hover:border-[var(--border-primary)]">Stories</a>
          <a href="/wandering" class="text-decoration-none text-sm text-muted-custom hover:text-[var(--accent)] transition-colors px-5 py-3 rounded-lg hover:bg-[var(--bg-secondary)] border border-transparent hover:border-[var(--border-primary)]">Wandering</a>
          <a href="/prayer-request" class="text-decoration-none text-sm text-muted-custom hover:text-[var(--accent)] transition-colors px-5 py-3 rounded-lg hover:bg-[var(--bg-secondary)] border border-transparent hover:border-[var(--border-primary)]">Prayer</a>
        </div>

        <div class="max-w-md mx-auto">
          <blockquote class="text-sm text-muted-custom italic leading-relaxed">
            "Come to me, all you who are weary and burdened, and I will give you rest." — Matthew 11:28
          </blockquote>
        </div>
      </div>
    </footer>
  );
}