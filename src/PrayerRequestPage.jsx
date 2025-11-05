import { useState } from 'preact/hooks';

export function PrayerRequestPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    request: '',
    type: ''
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
      const response = await fetch('http://localhost:5000/api/prayer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          request: formData.request.trim(),
          type: formData.type.trim(),
          website: '' // Honeypot field
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', request: '', type: '' });
        
        // Reset success message after 10 seconds
        setTimeout(() => setIsSubmitted(false), 10000);
      } else {
        throw new Error(data.message || 'Failed to submit prayer request');
      }
    } catch (error) {
      console.error('Prayer request error:', error);
      alert('Sorry, there was an error submitting your prayer request. Please try again.');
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
          <h1 class="text-5xl md:text-6xl font-bold mb-6">Prayer Requests</h1>
          <p class="text-xl text-muted-custom mb-8">Share your heart with us. We believe in the power of prayer.</p>
        </header>

        <main class="prose prose-lg max-w-none">
          {/* Success Message */}
          {isSubmitted && (
            <div class="mb-8 p-6 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center">
              <div class="mb-4">
                <svg class="w-12 h-12 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-semibold mb-2">Your Prayer Request Has Been Received</h3>
              <p class="text-lg mb-2">Thank you for trusting us with your prayer request.</p>
              <p class="text-sm">We will be praying for you and your situation.</p>
            </div>
          )}

          <div class="card-custom p-8 mb-8">
            <div class="mb-8">
              <h3 class="text-2xl font-semibold mb-6 text-accent">Why We Pray Together</h3>
              <p class="mb-6 text-lg leading-relaxed">
                Prayer is not a formula or a performance—it's simply talking to God. Whether you're facing a specific challenge, 
                celebrating a blessing, or just need someone to join you in conversation with the Father, we're honored to pray with you.
              </p>
              
              <div class="mb-6 p-6 bg-[var(--bg-secondary)] rounded-lg">
                <p class="font-semibold mb-2 text-muted-custom">Matthew 18:20</p>
                <p class="text-lg italic mb-4 font-serif text-[var(--accent)]">
                  "For where two or three gather in my name, there am I with them."
                </p>
              </div>
              
              <p class="text-muted-custom">
                Your prayer requests are kept confidential and are handled with care. We believe God hears every prayer, 
                and we're simply joining our voices with yours.
              </p>
            </div>

            {!isSubmitted && (
              <div class="mb-8">
                <h3 class="text-2xl font-semibold mb-6 text-accent">Share Your Prayer Request</h3>
                
                <form onSubmit={handleSubmit} class="space-y-8">
                  <div class="grid md:grid-cols-2 gap-6">
                    <div>
                      <label class="form-label-custom">
                        Your Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onInput={(e) => handleInputChange('name', e.target.value)}
                        class="form-control-custom"
                        placeholder="How would you like us to address you?"
                      />
                      <p class="text-sm text-muted-custom mt-2">Leave blank to remain anonymous</p>
                    </div>

                    <div>
                      <label class="form-label-custom">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onInput={(e) => handleInputChange('email', e.target.value)}
                        class="form-control-custom"
                        placeholder="If you'd like a response (optional)"
                      />
                      <p class="text-sm text-muted-custom mt-2">Only if you'd like us to follow up</p>
                    </div>
                  </div>

                  <div>
                    <label class="form-label-custom">
                      Prayer Category (Optional)
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => handleInputChange('type', e.target.value)}
                      class="form-control-custom"
                    >
                      <option value="">Select a category (optional)</option>
                      <option value="Healing">Healing</option>
                      <option value="Guidance">Guidance</option>
                      <option value="Relationship">Relationships</option>
                      <option value="Provision">Financial/Provision</option>
                      <option value="Spiritual">Spiritual Growth</option>
                      <option value="Thanksgiving">Thanksgiving</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label class="form-label-custom">
                      Your Prayer Request *
                    </label>
                    <textarea
                      value={formData.request}
                      onInput={(e) => handleInputChange('request', e.target.value)}
                      class="form-control-custom"
                      rows="8"
                      placeholder="Share what's on your heart. Be as specific or general as you'd like. There's no right or wrong way to ask for prayer."
                      required
                    ></textarea>
                    <p class="text-sm text-muted-custom mt-2">
                      Whether it's a struggle, a celebration, or simply a desire for God's presence—we're here to pray with you.
                    </p>
                  </div>

                  {/* Honeypot field for spam protection */}
                  <div class="hidden">
                    <input type="text" name="website" tabindex="-1" autocomplete="off" />
                  </div>

                  <div class="text-center pt-6">
                    <button
                      type="submit"
                      class="btn-custom text-lg px-8 py-4"
                      disabled={isSubmitting || !formData.request.trim()}
                    >
                      {isSubmitting ? 'Submitting Your Request...' : 'Submit Prayer Request'}
                    </button>
                  </div>
                </form>

                <div class="mt-8 p-6 bg-[var(--bg-secondary)] rounded-lg">
                  <h4 class="font-semibold mb-3 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                    Privacy & Confidentiality
                  </h4>
                  <p class="text-muted-custom text-sm">
                    Your prayer requests are sent securely and kept completely confidential. They are not stored on our servers 
                    and are only seen by our prayer team. We will never share your information with anyone else.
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