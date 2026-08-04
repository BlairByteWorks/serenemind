
function About() {
  return (
    <main className="pt-[144px] pb-[144px] flex flex-col flex-grow min-h-screen gap-16 bg-[linear-gradient(rgba(245,248,246,0.85),rgba(245,248,246,0.85)),url('/images/landing-bg.jpeg')] bg-cover bg-center bg-fixed">
      
      <div className="container flex-col w-full flex-grow flex gap-16">
      {/* Hero Section */}
      <section className="pt-10 text-center flex flex-col items-center">
        <h1 className="font-headline-xl text-on-surface max-w-2xl mx-auto">A digital space for clarity and reflection.</h1>
        <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto mt-4">
          We believe mental wellness should be accessible, judgment-free, and profoundly private. SereneMind offers a supportive environment to explore your thoughts anytime, anywhere.
        </p>
      </section>

      {/* How It Works (Bento Grid) */}
      <section className="flex flex-col gap-10">
        <h2 className="font-headline-lg text-primary text-center">How It Works</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Card 1 */}
          <div className="p-6 rounded-xl flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-white/60 backdrop-blur-md border border-slate-200/50 shadow-sm">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined icon-filled text-2xl">forum</span>
            </div>
            <h3 className="font-headline-md text-on-surface">Start a Conversation</h3>
            <p className="font-body-md text-on-surface-variant">Simply begin typing. The AI is ready to listen, reflect, and guide you through your thoughts with empathy and zero judgment.</p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-xl flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-white/60 backdrop-blur-md border border-slate-200/50 shadow-sm">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined icon-filled text-2xl">psychology</span>
            </div>
            <h3 className="font-headline-md text-on-surface">Evidence-Based Approaches</h3>
            <p className="font-body-md text-on-surface-variant">Our models are trained on cognitive behavioral principles to help you identify patterns and reframe negative thoughts effectively.</p>
          </div>

          {/* Card 3 (Full Width) */}
          <div className="p-6 rounded-xl flex flex-col items-center text-center gap-4 md:col-span-2 transition-transform duration-300 hover:-translate-y-1 bg-white/60 backdrop-blur-md border border-slate-200/50 shadow-sm">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-tertiary-container text-on-tertiary-container">
              <span className="material-symbols-outlined icon-filled text-2xl">auto_graph</span>
            </div>
            <h3 className="font-headline-md text-on-surface">Reflect &amp; Grow</h3>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">Review your past sessions in a secure journal format to track your mood over time and celebrate your personal growth milestones.</p>
          </div>
        </div>
      </section>

      {/* Privacy Commitment */}
      <section className="p-10 rounded-xl flex flex-col gap-10 relative overflow-hidden bg-white/60 backdrop-blur-md border border-slate-200/50 shadow-sm">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col text-center">
          <span className="material-symbols-outlined text-primary text-5xl icon-filled mx-auto mb-4">shield</span>
          <h2 className="font-headline-lg text-on-surface mb-4">Our Commitment to Privacy</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">Your vulnerability requires absolute security. We've built our platform from the ground up to ensure your data is entirely yours.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="material-symbols-outlined text-secondary text-4xl mb-2">person_off</span>
            <h4 className="font-label-md font-bold text-on-surface">Complete Anonymity</h4>
            <p className="font-body-md text-on-surface-variant text-sm mt-1">No names, no emails required to start chatting. You remain entirely anonymous.</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="material-symbols-outlined text-secondary text-4xl mb-2">no_accounts</span>
            <h4 className="font-label-md font-bold text-on-surface">No Demographics</h4>
            <p className="font-body-md text-on-surface-variant text-sm mt-1">We don't collect age, location, or background data. No forms, just support.</p>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="material-symbols-outlined text-secondary text-4xl mb-2">enhanced_encryption</span>
            <h4 className="font-label-md font-bold text-on-surface">End-to-End Encryption</h4>
            <p className="font-body-md text-on-surface-variant text-sm mt-1">Your chats are encrypted in transit and at rest. Only you hold the key to your history.</p>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}

export default About;
