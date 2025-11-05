import './app.css';
import { Router, Route } from 'preact-router';
import { Header } from './Header.jsx';
import { Hero } from './Hero.jsx';
import { About } from './About.jsx';
import { AboutPage } from './AboutPage.jsx';
import { ContentGrid } from './ContentGrid.jsx';
import { RealStories } from './RealStories.jsx';
import { ShareStory } from './ShareStory.jsx';
import { PrayerRequest } from './PrayerRequest.jsx';
import { PrayerRequestPage } from './PrayerRequestPage.jsx';
import { Wandering } from './Wandering.jsx';
import { Footer } from './Footer.jsx';
import { useEffect } from 'preact/hooks';

function Home() {
  return (
    <main class="relative">
      <Hero />
      <About />
      <ContentGrid />
      <PrayerRequest />
    </main>
  );
}

export function App() {
  useEffect(() => {
    // Add body class for styling
    document.body.className = 'subtle-background';
    
    // Initialize theme if not already set
    if (!localStorage.getItem('theme')) {
      localStorage.setItem('theme', 'dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  return (
    <div class="min-h-screen bg-primary text-primary">
      <Header />
      <Router>
        <Route path="/" component={Home} />
        <Route path="/about" component={AboutPage} />
        <Route path="/prayer-request" component={PrayerRequestPage} />
        <Route path="/share-story" component={ShareStory} />
        <Route path="/real-stories" component={RealStories} />
        <Route path="/testimonies" component={RealStories} />
        <Route path="/wandering" component={Wandering} />
      </Router>
      <Footer />
    </div>
  );
}
