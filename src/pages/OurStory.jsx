import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, duration = 2, suffix = "+" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setDisplayValue(Math.floor(progress * value));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [value, duration, isInView]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function OurStory() {
  return (
    <div className="w-full bg-ivory">
      {/* Hero Section */}
      <section className="py-24 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Collage */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="h-48 md:h-64 rounded-2xl bg-cover bg-center shadow-md transform -translate-y-4"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=800)' }}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="h-48 md:h-64 rounded-2xl bg-cover bg-center shadow-md transform translate-y-4"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800)' }}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-48 md:h-64 rounded-2xl bg-cover bg-center shadow-md transform -translate-y-4"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800)' }}
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="h-48 md:h-64 rounded-2xl bg-cover bg-center shadow-md transform translate-y-4"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800)' }}
            ></motion.div>
          </div>

          {/* Right: Text */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-burgundy font-bold mb-6 inline-block relative group">
              Our Story
              <span className="block h-1.5 w-full bg-gold mt-2 rounded-full transform origin-left transition-transform duration-700"></span>
            </h1>
            <div className="text-lg text-charcoal/80 space-y-6 leading-relaxed">
              <p>
                We Aura began with a simple vision – to make weddings stress-free, joyful, and unforgettable. Planning a wedding can often feel overwhelming, with countless vendors to manage and details to coordinate.
              </p>
              <p>
                We saw the need for a beautiful, seamless solution: a one-stop platform where every service, from the perfect photographer to the most stunning decor, could be found under one roof. 
              </p>
              <p>
                Today, operating across Lucknow, Unnao, and Jaipur, our dedicated team of visionaries and planners work tirelessly to turn your dream Pinterest boards into a stunning reality.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Goal Section */}
      <section className="py-24 bg-burgundy text-ivory text-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative"
        >
          <span className="absolute -top-12 -left-4 text-8xl text-rose-gold/30 font-serif leading-none">“</span>
          <h2 className="text-3xl md:text-5xl font-heading italic leading-tight relative z-10 font-medium">
            Our goal is to make every wedding seamless, beautiful, and memorable.
          </h2>
          <span className="absolute -bottom-16 -right-4 text-8xl text-rose-gold/30 font-serif leading-none">”</span>
        </motion.div>
      </section>

      {/* Stats Row */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-rose-gold/30">
          <div className="w-full flex-1 pt-6 md:pt-0">
            <h3 className="text-5xl md:text-6xl font-heading text-gold font-bold mb-2">
              <AnimatedCounter value={500} />
            </h3>
            <p className="text-lg text-charcoal/70 uppercase tracking-widest font-medium">Weddings</p>
          </div>
          <div className="w-full flex-1 pt-10 md:pt-0">
            <h3 className="text-5xl md:text-6xl font-heading text-gold font-bold mb-2">
              <AnimatedCounter value={3} suffix="" />
            </h3>
            <p className="text-lg text-charcoal/70 uppercase tracking-widest font-medium">Cities</p>
          </div>
          <div className="w-full flex-1 pt-10 md:pt-0">
            <h3 className="text-5xl md:text-6xl font-heading text-gold font-bold mb-2">
              <AnimatedCounter value={50} />
            </h3>
            <p className="text-lg text-charcoal/70 uppercase tracking-widest font-medium">Trusted Vendors</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-champagne/40 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading text-burgundy font-bold mb-16">What Drives Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-ivory p-8 rounded-2xl shadow-lg border border-gold/10"
            >
              <div className="text-5xl mb-4">💛</div>
              <h3 className="text-2xl font-heading font-semibold text-charcoal mb-3">Passion</h3>
              <p className="text-charcoal/70">We love what we do, and we pour our hearts into making your day perfect.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-ivory p-8 rounded-2xl shadow-lg border border-gold/10"
            >
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-heading font-semibold text-charcoal mb-3">Trust</h3>
              <p className="text-charcoal/70">Reliability is our cornerstone. You can count on our vendors and our word.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-ivory p-8 rounded-2xl shadow-lg border border-gold/10"
            >
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-heading font-semibold text-charcoal mb-3">Perfection</h3>
              <p className="text-charcoal/70">It's the little details that matter. We strive for flawlessness in every execution.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
