export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-black min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-zinc-900 dark:text-zinc-50 mb-6">About Tennis Rituals</h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
            "The difference between a good player and a great player is what they do when nobody is watching."
          </p>
        </header>

        <div className="prose prose-lg dark:prose-invert prose-zinc prose-serif">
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
