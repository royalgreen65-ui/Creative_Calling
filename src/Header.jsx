import { ThemeToggle } from './ThemeToggle.jsx';

export function Header() {
  return (
    <nav class="sticky top-0 bg-custom border-b border-custom z-50 backdrop-blur-lg bg-opacity-80">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between py-4">
          <a href="/" class="flex items-center text-xl font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-all duration-300">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-3 logo-svg">
              <path d="M15.5 5.5C15.5 10.4706 11.4706 14.5 6.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>
              <path d="M17.5 9.5C17.5 13.366 14.366 16.5 10.5 16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>
              <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.6"></circle>
            </svg>
            <span class="font-serif">Creative Calling</span>
          </a>
          
          <div class="hidden md:flex items-center space-x-8">
            <a href="/" class="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-all duration-300 font-medium relative group">
              Home
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/about" class="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-all duration-300 font-medium relative group">
              About
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/real-stories" class="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-all duration-300 font-medium relative group">
              Testimonies
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/wandering" class="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-all duration-300 font-medium relative group">
              Wandering
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="/prayer-request" class="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-all duration-300 font-medium relative group">
              Prayer
              <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
            </a>
            
            <div class="ml-4 pl-4 border-l border-[var(--border-primary)]">
              <ThemeToggle />
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div class="md:hidden flex items-center space-x-4">
            <ThemeToggle />
            <button class="btn-secondary p-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}