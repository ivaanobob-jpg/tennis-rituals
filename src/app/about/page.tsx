export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen py-20 px-6 sm:px-10 text-black">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 border-b border-border pb-10">
          <h1 className="text-[40px] sm:text-[64px] font-[800] text-black uppercase tracking-tighter leading-none mb-10">About Tennis Rituals</h1>
          <p className="text-[18px] sm:text-[24px] text-black/60 leading-tight font-medium uppercase italic">
            "The difference between a good player and a great player is what they do when nobody is watching."
          </p>
        </header>

        <div className="prose prose-zinc max-w-none 
          prose-p:text-[15px] prose-p:leading-[1.6] prose-p:text-black/90 prose-p:font-normal
          prose-headings:text-black prose-headings:font-[800] prose-headings:uppercase prose-headings:tracking-tight
          prose-strong:font-[700] prose-strong:text-black
          prose-li:text-[15px] prose-li:leading-[1.6]">
          <p>
            Tennis Rituals is a digital publication dedicated to exploring the psychological and physical 
            frameworks that define elite performance on the court. 
          </p>
          <p>
            We believe that tennis is as much a mental battle as it is a physical one. While technical 
            ability is the foundation, the rituals—those small, repeated actions and internal 
            dialogues—are what sustain a player through the most grueling matches.
          </p>
          
          <h2>Our Mission</h2>
          <p>
            Our goal is to pull back the curtain on how semi-pro and elite players prepare themselves for 
            competition. We cover:
          </p>
          <ul>
            <li><strong>Inner Game:</strong> The mental preparation and focus techniques used under pressure.</li>
            <li><strong>Science:</strong> The physiological reasoning behind specific pre-match routines.</li>
            <li><strong>Body & Prep:</strong> Nutritional and physical habits that optimize performance.</li>
            <li><strong>Failure Rituals:</strong> How players recover and reset after a double fault or a lost set.</li>
            <li><strong>Interviews:</strong> First-hand accounts of the superstitions and routines of top athletes.</li>
          </ul>

          <p>
            Whether you are a serious competitor looking to refine your own preparation or a fan of 
            the game's deep psychological layers, Tennis Rituals offers a serious, editorial look at the 
            invisible side of tennis.
          </p>
        </div>
      </div>
    </div>
  );
}
