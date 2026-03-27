import { motion } from 'framer-motion';
import { Camera, Video } from 'lucide-react';

const themes = [
  { name: 'Boho & Rustic', img: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800' },
  { name: 'Royal Heritage', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800' },
  { name: 'Minimalist & Modern', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800' },
  { name: 'Nature Retreat', img: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800' },
  { name: 'Vintage Glamour', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
];

export default function PreWedding() {
  return (
    <div className="w-full bg-ivory">
      {/* Hero Section */}
      <section className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600)' }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-heading text-ivory font-bold mb-4 drop-shadow-md">
            Pre-Wedding Magic 📸
          </h1>
          <p className="text-lg md:text-xl text-ivory/90 max-w-2xl mx-auto font-light shadow-sm">
            Telling your love story through breathtaking frames.
          </p>
        </motion.div>
      </section>

      {/* Split Section */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px] w-full"
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800)' }}
            ></div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-heading text-burgundy font-bold mb-6">The Perfect Prelude to Forever</h2>
            <div className="space-y-4 text-charcoal/80">
              <p>
                Your pre-wedding shoot is more than just photographs; it's a celebration of your journey together before making the ultimate commitment. 
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-charcoal">
                <li><strong className="text-burgundy">Handpicked Locations:</strong> From royal palaces to serene beaches, we find the perfect backdrop.</li>
                <li><strong className="text-burgundy">Curated Themes:</strong> Personalised concepts that reflect your unique personalities.</li>
                <li><strong className="text-burgundy">Outfit & Styling:</strong> Expert guidance on wardrobes that pop on camera.</li>
                <li><strong className="text-burgundy">Top Photographers:</strong> We match you with artists who understand your vision.</li>
              </ul>
            </div>
            <a 
              href="https://wa.me/919115201070" 
              target="_blank" rel="noopener noreferrer"
              className="mt-8 inline-block px-8 py-3 bg-gold text-charcoal font-medium rounded-full hover:bg-burgundy hover:text-ivory transition-colors duration-300"
            >
              Book Your Shoot
            </a>
          </motion.div>
        </div>
      </section>

      {/* Themes Gallery (Horizontal Scroll) */}
      <section className="py-16 bg-blush overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading text-burgundy font-bold">Trending Themes</h2>
          <p className="text-charcoal/70 mt-3">Swipe or scroll to explore popular aesthetics</p>
        </div>
        
        {/* Horizontal scroll container */}
        <div className="flex overflow-x-auto pb-8 hide-scrollbar snap-x snap-mandatory px-4 md:px-8 max-w-7xl mx-auto gap-6">
          {themes.map((theme, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="flex-none w-[280px] md:w-[350px] h-[400px] rounded-2xl overflow-hidden relative shadow-lg snap-center group cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${theme.img})` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-heading text-ivory font-semibold group-hover:text-gold transition-colors">{theme.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading text-burgundy font-bold">How It Works</h2>
        </div>
        
        <div className="relative border-l-2 border-rose-gold/50 ml-4 md:ml-0 md:border-none md:space-y-12">
          {/* Vertical timeline line for larger screens */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-rose-gold/50 -translate-x-1/2"></div>
          
          {[
            { step: '01', title: 'Share Your Vision', desc: 'Tell us a bit about your style, preferred vibes, and budget requirements.' },
            { step: '02', title: 'We Match The Perfect Team', desc: 'We pair you with incredible photographers, stylists, and location options.' },
            { step: '03', title: 'Review & Confirm', desc: 'Approve the itinerary, finalise the themes, and get ready for the shoot.' },
            { step: '04', title: 'Enjoy Your Shoot!', desc: 'Relax and let the lens capture the pure, unfiltered magic between you.' }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative flex md:justify-center items-center gap-6 md:gap-0 pl-10 md:pl-0 mb-8 md:mb-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Dot */}
              <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-gold ring-4 ring-ivory z-10"></div>
              
              {/* Content Box */}
              <div className={`md:w-5/12 bg-white p-6 rounded-2xl shadow-md border border-blush ${index % 2 === 0 ? 'md:mr-8 md:text-right' : 'md:ml-8'}`}>
                <span className="text-rose-gold font-bold text-lg mb-2 block">{item.step}</span>
                <h3 className="text-xl font-heading font-semibold text-charcoal mb-2">{item.title}</h3>
                <p className="text-charcoal/70 text-sm">{item.desc}</p>
              </div>
              
              {/* Empty placeholder for alignment */}
              <div className="hidden md:block md:w-5/12"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Available */}
      <section className="py-16 bg-charcoal text-ivory text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-gold mb-10">Our Expertise</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-8 md:gap-16">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-ivory/5 p-8 rounded-2xl border border-ivory/10 w-full sm:w-64 flex flex-col items-center shadow-lg"
            >
              <div className="bg-rose-gold p-4 rounded-full mb-4">
                <Camera size={32} className="text-ivory" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Photography</h3>
              <p className="text-sm text-ivory/60">Candid, Drone, and Traditional shots.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-ivory/5 p-8 rounded-2xl border border-ivory/10 w-full sm:w-64 flex flex-col items-center shadow-lg"
            >
              <div className="bg-rose-gold p-4 rounded-full mb-4">
                <Video size={32} className="text-ivory" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Videography</h3>
              <p className="text-sm text-ivory/60">Cinematic reels, teasers, and full films.</p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Hide Scrollbar Style Inject */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
