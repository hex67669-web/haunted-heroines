/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

const films = [
  {
    id: "wuthering",
    title: "Wuthering Heights",
    plot: "On the Yorkshire moors, Catherine and Heathcliff’s love endures beyond death, binding landscape, memory, and desire into a single haunting.",
    why: "The Gothic begins here—as atmosphere and emotion. Love becomes obsession. The past refuses to remain past.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "rebecca",
    title: "Rebecca",
    plot: "A young bride arrives at Manderley, only to find herself overshadowed by the memory of her husband’s first wife.",
    why: "A house can remember. A name can disappear. The heroine is defined by absence—and begins to resist it.",
    image: "https://auxiliarymemory.com/wp-content/uploads/2023/09/rebecca.jpg"
  },
  {
    id: "janeeyre",
    title: "Jane Eyre",
    plot: "A governess forms a bond with her employer, while a hidden secret within the house threatens to undo everything.",
    why: "Here, the heroine speaks. Moral clarity replaces uncertainty. The Gothic becomes a space of confrontation.",
    image: "https://dorsetstudio.com/home/wp-content/uploads/2011/02/jane-eyre-poster-L-sue_hutchings_dorset_studio.png"
  },
  {
    id: "gaslight",
    title: "Gaslight",
    plot: "A woman begins to doubt her sanity as her husband manipulates her perception of reality.",
    why: "The horror is not supernatural. It is psychological. To question reality is to lose control—to reclaim it is to survive.",
    image: "https://miro.medium.com/v2/resize:fit:2000/format:webp/1*zQlZ27q4n08-GRN6aleiBQ.png"
  },
  {
    id: "spiral",
    title: "The Spiral Staircase",
    plot: "In a storm-bound mansion, a mute woman is targeted by a killer who preys on vulnerability.",
    why: "Silence becomes danger. The gaze becomes violence. The Gothic reaches its most extreme form: to be unseen is to be at risk.",
    image: "https://www.movieposterstudio.com/pimg/SpiralStaircase_USHS.jpg"
  }
];

export default function App() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Ken Burns effect for hero background
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.5]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <main className="relative min-h-screen bg-black selection:bg-white selection:text-black">
      {/* Film Grain Overlay */}
      <div className="grain-overlay" />

      {/* SECTION 1: HERO SECTION */}
      <section 
        ref={heroRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Ken Burns Effect */}
        <motion.div 
          style={{ scale, opacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-10" />
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/2014_Ziarno_na_fotografii_analogowej.jpg/960px-2014_Ziarno_na_fotografii_analogowej.jpg" 
            alt="Gothic Background"
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Fog Layers */}
        <div className="fog-layer opacity-30" />
        <div className="fog-layer opacity-20 delay-700" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="font-cinzel text-5xl md:text-8xl tracking-[0.2em] mb-4 leading-tight">
              HAUNTED HEROINES
            </h1>
            <p className="font-sans text-sm md:text-lg tracking-[0.4em] uppercase text-gray-400 mb-12">
              Gothic Women in 1940s Hollywood
            </p>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="h-px w-24 bg-white/30 mx-auto mb-8"
            />
            <p className="font-playfair italic text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              A curated selection of five films exploring fear, memory, and female subjectivity
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/30 text-xs tracking-widest uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* SECTION 2: HOOK (ATMOSPHERIC TEXT) */}
      <section className="py-40 px-6 flex items-center justify-center bg-black">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center space-y-8 max-w-3xl"
        >
          {[
            "There is always a house.",
            "A corridor in shadow.",
            "A door that should remain closed.",
            "A presence that lingers.",
            "And within it—a woman."
          ].map((line, i) => (
            <motion.p 
              key={i}
              variants={itemVariants}
              className="font-playfair text-2xl md:text-4xl italic text-gray-200 leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3: ABOUT THE PROGRAMME */}
      <section className="py-40 px-6 md:px-20 bg-black border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-4"
          >
            <h2 className="font-sans text-xs tracking-[0.5em] uppercase text-gray-500 sticky top-10">
              ABOUT THE PROGRAMME
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:col-span-8 space-y-8"
          >
            <p className="font-sans text-xl md:text-2xl font-light leading-relaxed text-gray-300">
              Haunted Heroines explores a cycle of Hollywood films produced between 1939 and 1946, a period shaped by war, uncertainty, and a renewed fascination with the past. Drawing on 19th-century Gothic literature, these films reimagine distant settings—moors, mansions, and shadowed interiors—not simply as historical backdrops, but as spaces charged with memory, secrecy, and unease.
            </p>
            <p className="font-sans text-lg md:text-xl font-light leading-relaxed text-gray-400">
              Within these environments, what appears to be safe—home, marriage, or intimacy—gradually reveals itself as something more controlling and unstable. From the windswept longing of Wuthering Heights to the oppressive domestic spaces of Rebecca and Jane Eyre, the house becomes a site where identity is shaped and constrained. In Gaslight, this control turns psychological, while The Spiral Staircase pushes it toward fear and vulnerability.
            </p>
            <p className="font-sans text-lg md:text-xl font-light leading-relaxed text-gray-400">
              Across these films, the heroine does not simply encounter danger—she enters a system that defines, silences, and contains her.
            </p>
            <p className="font-sans text-lg md:text-xl font-light leading-relaxed text-gray-400">
              These women are not only haunted by the past.<br />
              <span className="text-white">They are caught within it.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: PROGRAMME (FILM LIST) */}
      <section id="programme" className="py-40 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans text-xs tracking-[0.5em] uppercase text-gray-500 mb-20"
          >
            PROGRAMME
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 mb-24">
            {films.map((film, i) => (
              <motion.div
                key={film.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <a 
                  href={`#${film.id}`}
                  className="font-cinzel text-xl md:text-3xl tracking-wider text-gray-400 group-hover:text-white transition-colors duration-500 block py-2"
                >
                  {film.title}
                </a>
                <motion.div 
                  className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-500"
                />
              </motion.div>
            ))}
          </div>

          <motion.a
            href={`#${films[0].id}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group inline-flex items-center gap-4 font-sans text-sm tracking-[0.3em] uppercase text-gray-400 hover:text-white transition-colors"
          >
            Explore the films
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.a>
        </div>
      </section>

      {/* SECTION 5: TRANSITION */}
      <section className="py-60 px-6 flex items-center justify-center bg-black relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="text-center z-10"
        >
          <p className="font-playfair text-3xl md:text-5xl italic text-gray-300 tracking-tight leading-tight">
            "Five women. Five houses. <br className="hidden md:block" /> Five ways of being haunted."
          </p>
        </motion.div>
      </section>

      {/* FILM DETAIL SECTIONS */}
      {films.map((film, i) => (
        <section 
          key={film.id} 
          id={film.id} 
          className="py-40 px-6 md:px-20 bg-black border-t border-white/5 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image Column */}
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className={`relative aspect-[4/5] overflow-hidden group ${i % 2 !== 0 ? 'lg:order-2' : ''}`}
              >
                <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-700" />
                <img 
                  src={film.image} 
                  alt={film.title}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Text Column */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.3 }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <h3 className="font-cinzel text-4xl md:text-6xl tracking-[0.1em] text-white drop-shadow-[0_4px_12px_rgba(255,255,255,0.1)] hover:text-gray-100 transition-all duration-700 cursor-default uppercase">
                    {film.title}
                  </h3>
                  <div className="h-px w-24 bg-white/10" />
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="font-sans text-[10px] tracking-[0.4em] uppercase text-gray-500">PLOT</h4>
                    <p className="font-sans text-lg md:text-xl font-light text-gray-300 leading-relaxed film-plot">
                      {film.plot}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-sans text-[10px] tracking-[0.4em] uppercase text-gray-500">WHY THIS FILM</h4>
                    <p className="font-playfair italic text-xl md:text-2xl text-gray-400 leading-[1.8] film-quote whitespace-pre-line">
                      {film.why}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CLOSING SECTION */}
      <section className="py-60 px-6 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="space-y-8"
          >
            <p className="font-playfair text-2xl md:text-4xl italic text-gray-300 leading-relaxed">
              Across these films, the Gothic heroine changes—<br />
              from haunted to aware, from passive to resistant.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 2 }}
            className="space-y-4"
          >
            <p className="font-sans text-xs tracking-[0.8em] uppercase text-gray-500">
              What remains is the question:
            </p>
            <h2 className="font-cinzel text-4xl md:text-6xl tracking-[0.2em] text-white">
              WHO CONTROLS WHAT IS REAL?
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 text-center">
        <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gray-600">
          © 1946 CINEMATIC ARCHIVE — GOTHIC HOLLYWOOD RETROSPECTIVE
        </p>
      </footer>
    </main>
  );
}
