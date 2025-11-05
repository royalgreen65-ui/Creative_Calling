import { useState } from 'preact/hooks';

export function ShareStory() {
  const [formData, setFormData] = useState({
    author: '',
    title: '',
    story: '',
    scripture: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          author: formData.author.trim() || 'Anonymous',
          title: formData.title.trim(),
          body: formData.story.trim(),
          scripture: formData.scripture.trim(),
          website: '' // Honeypot field
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        setFormData({ author: '', title: '', story: '', scripture: '' });
        
        // Reset success message after 10 seconds
        setTimeout(() => setIsSubmitted(false), 10000);
      } else {
        throw new Error(data.message || 'Failed to submit story');
      }
    } catch (error) {
      console.error('Story submission error:', error);
      alert('Sorry, there was an error submitting your story. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <h1 class="text-5xl md:text-6xl font-bold mb-6">Share Your Story</h1>
          <p class="text-xl text-muted-custom mb-8">Tell us how God has moved in your life</p>
        </header>

        <main class="prose prose-lg max-w-none">
          <div class="card-custom p-8 mb-8">
            {/* Success Message */}
            {isSubmitted && (
              <div class="mb-8 p-6 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center">
                <div class="mb-4">
                  <svg class="w-12 h-12 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold mb-2">Thank You for Sharing!</h3>
                <p class="text-lg mb-2">Your story has been submitted for review and will be published soon.</p>
                <p class="text-sm">We're honored to hear how God has worked in your life.</p>
              </div>
            )}

            <div class="mb-8">
              <h3 class="text-2xl font-semibold mb-6 text-accent">Your Testimony Matters</h3>
              <p class="mb-6 text-lg leading-relaxed">
                God has been faithful in your life, and your story can encourage others who are walking through similar seasons. 
                Whether it's a moment of breakthrough, healing, provision, or simply His quiet presence in difficulty—
                your testimony is a powerful reminder of His goodness.
              </p>
              
              <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="font-semibold mb-2 text-muted-custom">Psalm 107:2</p>
                <blockquote class="text-lg italic mb-4 font-serif">
                  "Let the redeemed of the Lord tell their story—those he redeemed from the lands of the enemy."
                </blockquote>
              </div>
            </div>

            {!isSubmitted && (
              <div class="mb-8">
                <h3 class="text-2xl font-semibold mb-6 text-accent">Tell Your Story</h3>
                
                <form onSubmit={handleSubmit} class="space-y-8">
                  <div class="grid md:grid-cols-2 gap-6">
                    <div>
                      <label class="block text-[var(--text-main)] font-semibold mb-3 text-lg">
                        Your Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.author}
                        onInput={(e) => handleInputChange('author', e.target.value)}
                        class="w-full px-4 py-3 form-control-custom rounded-lg text-lg"
                        placeholder="How would you like to be credited?"
                      />
                      <p class="text-sm text-muted-custom mt-2">Leave blank to remain anonymous</p>
                    </div>

                    <div>
                      <label class="block text-[var(--text-main)] font-semibold mb-3 text-lg">
                        Scripture Reference (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.scripture}
                        onInput={(e) => handleInputChange('scripture', e.target.value)}
                        class="w-full px-4 py-3 form-control-custom rounded-lg text-lg"
                        placeholder="e.g., Romans 8:28, Jeremiah 29:11"
                      />
                      <p class="text-sm text-muted-custom mt-2">A verse that relates to your story</p>
                    </div>
                  </div>

                  <div>
                    <label class="block text-[var(--text-main)] font-semibold mb-3 text-lg">
                      Story Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onInput={(e) => handleInputChange('title', e.target.value)}
                      class="w-full px-4 py-3 form-control-custom rounded-lg text-lg"
                      placeholder="Give your story a meaningful title"
                      required
                    />
                    <p class="text-sm text-muted-custom mt-2">Something that captures the heart of your testimony</p>
                  </div>

                  <div>
                    <label class="block text-[var(--text-main)] font-semibold mb-3 text-lg">
                      Your Story *
                    </label>
                    <textarea
                      value={formData.story}
                      onInput={(e) => handleInputChange('story', e.target.value)}
                      class="w-full px-4 py-3 form-control-custom rounded-lg text-lg"
                      rows="12"
                      placeholder="Share how God has worked in your life. Be specific about His faithfulness, grace, and love. Your story could be the encouragement someone needs today."
                      required
                    ></textarea>
                    <p class="text-sm text-muted-custom mt-2">Take your time to share the details—how did God move? What did you learn? How has it changed you?</p>
                  </div>

                  {/* Honeypot field for spam protection */}
                  <div class="hidden">
                    <input type="text" name="website" tabindex="-1" autocomplete="off" />
                  </div>

                  <div class="text-center pt-6">
                    <button
                      type="submit"
                      class="btn-custom text-lg px-8 py-4"
                      disabled={isSubmitting || !formData.title.trim() || !formData.story.trim()}
                    >
                      {isSubmitting ? 'Submitting Your Story...' : 'Submit My Story'}
                    </button>
                  </div>
                </form>

                <div class="mt-8 p-6 bg-[var(--bg-secondary)] rounded-lg">
                  <h4 class="font-semibold mb-3">Review Process</h4>
                  <p class="text-muted-custom text-sm">
                    Stories are reviewed for appropriateness and biblical accuracy before publishing. 
                    We may edit for clarity and length while preserving the heart of your testimony. 
                    Thank you for sharing how God has been faithful in your life.
                  </p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}