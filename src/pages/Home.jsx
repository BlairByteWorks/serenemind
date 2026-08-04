import { Link } from 'react-router-dom';

function Home() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <main 
      className="flex flex-col relative overflow-hidden pt-[80px] pb-[112px] bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(245,248,246,0.85), rgba(245,248,246,0.85)), url('${baseUrl}images/landing-bg.jpeg')`
      }}
    >
      
      {/* Hero Section */}
      <section className="pt-16 pb-16 flex flex-col items-center gap-10 relative z-10 mb-16 md:flex-row container">
        <div className="flex-1 text-center flex flex-col gap-6 md:text-left">
          <div className="inline-flex items-center gap-2 bg-surface-container-high px-4 py-1.5 rounded-full self-center border border-outline-variant/30 mb-2 shadow-[0_10px_30px_rgba(47,62,70,0.05)] md:self-start">
            <span className="material-symbols-outlined icon-filled text-[16px] text-primary">psychiatry</span>
            <span className="font-label-sm text-on-surface-variant">Your Digital Sanctuary</span>
          </div>
          <h1 className="font-headline-xl text-on-surface m-0">
            A safe, encrypted space to talk, <br />
            <span className="text-primary">whenever you need it.</span>
          </h1>
          <p className="font-body-lg text-on-surface-variant max-w-[500px] mx-auto md:mx-0">
            Experience clarity and peace of mind through secure, compassionate AI-guided conversations designed to support your mental wellbeing.
          </p>
          <div className="flex flex-col gap-4 mt-4 justify-center sm:flex-row md:justify-start">
            <Link to="/chat" className="btn-primary font-label-md">
              Start Your Free Secure Chat
              <span className="material-symbols-outlined icon-filled">arrow_forward</span>
            </Link>
          </div>
          <div className="flex items-center gap-2 justify-center mt-2 md:justify-start">
            <span className="material-symbols-outlined text-secondary icon-filled text-[14px]">verified_user</span>
            <span className="font-label-sm text-secondary">End-to-End Encrypted &amp; Private</span>
          </div>
        </div>
        <div className="flex-1 w-full max-w-sm relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#c3e8fb]/50 to-[#e0f0fb]/50 rounded-full blur-3xl -z-10"></div>
          <div className="bg-surface-container-lowest rounded-[32px] p-4 shadow-[0_10px_30px_rgba(47,62,70,0.05)] border border-outline-variant/20 relative overflow-hidden transition-transform duration-700 group hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20 z-10 pointer-events-none rounded-[32px]"></div>
            
            {/* Dynamically point to the public folder using the baseUrl */}
            <img 
              src={`${baseUrl}images/main-image.jpg`} 
              alt="Evocative calming environment" 
              className="w-full aspect-[4/5] object-cover rounded-3xl transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute bottom-8 right-8 z-20 px-4 py-2 rounded-xl flex items-center gap-3 glass-card">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="font-label-sm text-on-surface">Available 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why SereneMind? Section */}
      <section className="bg-surface-container-low pt-16 pb-16 mb-16 relative">
        <div className="container">
          <h2 className="font-headline-lg text-on-surface text-center mb-12">Why SereneMind?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-primary-container text-on-primary-container">
                <span className="material-symbols-outlined icon-filled text-[30px]">schedule</span>
              </div>
              <h3 className="font-headline-md text-on-surface m-0 mb-3">Available 24/7</h3>
              <p className="font-body-md text-on-surface-variant">Mental health support doesn't wait for office hours. Connect with a compassionate AI companion anytime, anywhere.</p>
            </div>
            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-tertiary-container text-on-tertiary-container">
                <span className="material-symbols-outlined icon-filled text-[30px]">enhanced_encryption</span>
              </div>
              <h3 className="font-headline-md text-on-surface m-0 mb-3">Absolute Anonymity</h3>
              <p className="font-body-md text-on-surface-variant">Your conversations are strictly private. We use industry-leading encryption to ensure your thoughts remain yours alone.</p>
            </div>
            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center p-6 bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-secondary-container text-on-secondary-container">
                <span className="material-symbols-outlined icon-filled text-[30px]">science</span>
              </div>
              <h3 className="font-headline-md text-on-surface m-0 mb-3">Evidence-Based Support</h3>
              <p className="font-body-md text-on-surface-variant">Designed with input from mental health professionals, drawing on established therapeutic practices to guide you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it helps Section */}
      <section className="pt-16 pb-16 mb-16 flex flex-col items-center gap-12 md:flex-row container">
        <div className="flex-1 w-full">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvmTl-hqX-vUy3b_I_02qKqmukTg8ckdZ5-ywJ-x8on5J2ZISgC_x_HSwyoesZ_uTZAatzB4kyjHcrgf9YdtDqOZLBsRjJkpYPrDXvcN3xLFXsNhAAGkyXXfeaPKqqhs04JTriioS3EP6QaymB-8bni3hK2opNDEyzukQPiwjqwThfq_0iPqHlV72O0jcoXUMMCNgd6zow0LMikuE2kmVfZ7xjDRpc28Qfso9BTS5ya7cWYsZNUe70HQ" alt="Abstract calmness" className="w-full h-auto rounded-3xl shadow-lg border border-outline-variant/20" />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="font-headline-lg text-on-surface">The Power of Reflection</h2>
          <p className="font-body-lg text-on-surface-variant mb-4">
            Regularly articulating your thoughts and feelings can be profoundly grounding. Our AI gently prompts you to explore what's on your mind, helping you unpack complex emotions in a non-judgmental environment.
          </p>
          <p className="font-body-md text-on-surface-variant mb-4">
            Whether you're dealing with stress, anxiety, or simply need someone to listen, having a dedicated space for reflection fosters self-awareness and emotional resilience over time. It's not about immediate solutions, but about the therapeutic journey of being heard.
          </p>
          <ul className="flex flex-col gap-3 mt-2 p-0 list-none">
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary icon-filled">check_circle</span>
              <span className="font-body-md text-on-surface">Identify recurring thought patterns.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary icon-filled">check_circle</span>
              <span className="font-body-md text-on-surface">De-escalate acute moments of stress.</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary icon-filled">check_circle</span>
              <span className="font-body-md text-on-surface">Build a habit of emotional check-ins.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary/5 pt-16 pb-16 mb-16">
        <div className="container">
          <h2 className="font-headline-lg text-on-surface text-center mb-12">Stories of Calm</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="p-8 rounded-2xl shadow-sm border border-outline-variant/10 relative bg-surface-container-lowest">
              <span className="material-symbols-outlined absolute top-6 left-6 text-[36px] opacity-20 text-primary icon-filled">format_quote</span>
              <p className="font-body-lg text-on-surface-variant italic mb-6 relative z-10 mt-4">
                "I used to lie awake with racing thoughts. Having a secure place to literally type them out and receive empathetic, structured responses helps me wind down and finally sleep."
              </p>
              <p className="font-label-md text-on-surface font-semibold">— J., finding better rest</p>
            </div>
            <div className="p-8 rounded-2xl shadow-sm border border-outline-variant/10 relative bg-surface-container-lowest">
              <span className="material-symbols-outlined absolute top-6 left-6 text-[36px] opacity-20 text-secondary icon-filled">format_quote</span>
              <p className="font-body-lg text-on-surface-variant italic mb-6 relative z-10 mt-4">
                "It feels like journaling, but the journal talks back with exactly the gentle perspective I need. It's incredibly freeing to know I'm not burdening a friend, but I'm still being supported."
              </p>
              <p className="font-label-md text-on-surface font-semibold">— M., managing daily stress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-3xl mx-auto w-full px-5 text-center pt-16 mb-12">
        <h2 className="font-headline-xl text-on-surface mb-6">Ready to find your center?</h2>
        <p className="font-body-lg text-on-surface-variant mb-8">
          Take the first step towards a calmer mind. Your secure sanctuary is just a click away. No commitment required.
        </p>
        <Link to="/chat" className="btn-primary font-headline-md py-4 px-12 text-[24px]">
          Begin Chat
          <span className="material-symbols-outlined icon-filled">chat_bubble</span>
        </Link>
        <p className="font-label-sm text-on-surface-variant mt-4">100% Free &amp; Private</p>
      </section>
    </main>
  );
}

export default Home;