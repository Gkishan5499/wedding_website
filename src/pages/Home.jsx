import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, CalendarHeart, Award, Gem } from 'lucide-react';

const services = [
  { id: 1, name: 'Photography', emoji: '📸', tagline: 'Capture memories that last forever.', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800' },
  { id: 2, name: 'Makeup & Mehndi', emoji: '🎨', tagline: 'Flawless looks for your special day.', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
  { id: 3, name: 'Decoration', emoji: '🌸', tagline: 'Transforming venues into dreamscapes.', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800' },
  { id: 4, name: 'Catering', emoji: '🍴', tagline: 'A feast that delights every guest.', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800' },
  { id: 5, name: 'Rental Outfits', emoji: '👗', tagline: 'Stunning attire without the heavy price tag.', img: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800' },
  { id: 6, name: 'Digital Invites', emoji: '✉️', tagline: 'Elegant invites to announce your big day.', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800' },
];

const testimonials = [
  { 
    name: 'Riya & Amit', 
    text: 'We__Aura made our dream wedding a reality! The decor was stunning, and the team was supportive throughout. Highly recommended for flawless execution without stress!', 
    city: 'Lucknow' 
  },
  { 
    name: 'Sneha & Rohan', 
    text: 'Booking our pre-wedding shoot with them was the best decision. The photographers were incredibly talented and made us feel so special and natural in front of the lens.', 
    city: 'Jaipur' 
  },
  { 
    name: 'Priya & Vikas', 
    text: 'From catering to exquisite makeup, everything was flawless. Our guests couldn\'t stop praising the arrangements. Thank you so much, We__Aura!', 
    city: 'Unnao' 
  }
];

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear scale-110"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1600)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-0"></div>
        
        <motion.div 
          className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center mt-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={revealVariants} className="text-gold mb-4 flex gap-2 justify-center">
            <Heart size={20} fill="currentColor" />
            <Heart size={20} fill="currentColor" className="mt-2" />
            <Heart size={20} fill="currentColor" />
          </motion.div>
          <motion.h1 
            variants={revealVariants}
            className="text-5xl md:text-7xl lg:text-[80px] font-heading text-ivory font-bold mb-6 leading-tight drop-shadow-2xl tracking-wide"
          >
            Plan Your Dream Wedding <br className="hidden md:block" /> in One Place
          </motion.h1>
          <motion.p 
            variants={revealVariants}
            className="text-lg md:text-2xl text-ivory/90 mb-12 font-light max-w-3xl drop-shadow-xl tracking-wide"
          >
            Don't stress about your big day — We__Aura brings everything under one roof. Luxury, romance, and perfection.
          </motion.p>
          <motion.div 
            variants={revealVariants}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-4"
          >
            <Link 
              to="/services" 
              className="px-8 py-4 bg-gold text-charcoal rounded-full font-medium hover:bg-ivory hover:text-burgundy transition-all duration-300 text-lg sm:w-auto text-center shadow-[0_0_20px_rgba(201,169,110,0.5)] hover:shadow-[0_0_30px_rgba(201,169,110,0.8)] hover:-translate-y-1"
            >
              Explore Services
            </Link>
            <a 
              href="https://wa.me/919115201070" 
              target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border-2 border-ivory/80 text-ivory rounded-full font-medium hover:bg-ivory hover:text-charcoal transition-all duration-300 text-lg sm:w-auto text-center"
            >
              Contact Us
            </a>
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ivory/80 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-ivory/60 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-gold rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="py-10 bg-burgundy text-ivory relative z-20 border-b-4 border-gold">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-rose-gold/30">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-4 md:pt-0 pb-4 md:pb-0 font-medium text-lg flex flex-col items-center justify-center gap-2"
            >
              <Award className="text-gold mb-1" size={28} />
              <span>Trusted Vendors</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="pt-4 md:pt-0 pb-4 md:pb-0 font-medium text-lg flex flex-col items-center justify-center gap-2"
            >
              <Gem className="text-gold mb-1" size={28} />
              <span>Custom Luxury Packages</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="pt-4 md:pt-0 font-medium text-lg flex flex-col items-center justify-center gap-2"
            >
              <CalendarHeart className="text-gold mb-1" size={28} />
              <span>All Under One Roof</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlighted Promotion */}
      <section className="py-16 bg-champagne relative overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-gold/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-ivory/80 backdrop-blur-sm border border-gold/40 p-10 md:p-16 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500"
          >
            <h2 className="text-xl md:text-2xl font-bold text-rose-gold tracking-widest uppercase mb-4">✨ Special Offer ✨</h2>
            <h3 className="text-3xl md:text-5xl font-heading text-burgundy font-bold mb-6 leading-tight">
              Get a Complimentary Pre-Wedding Shoot
            </h3>
            <p className="text-charcoal/80 text-lg md:text-xl font-medium mb-8 max-w-2xl mx-auto">
              Book a complete Premium Wedding Package with us this month and receive a complimentary designer pre-wedding shoot at your favorite locale.
            </p>
            <a 
              href="https://wa.me/919115201070?text=Hi!%20I'm%20interested%20in%20the%20complimentary%20pre-wedding%20shoot%20offer." 
              target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-burgundy text-ivory rounded-full font-semibold hover:bg-gold hover:text-charcoal transition-colors text-lg"
            >
              Claim Offer via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Us Preview Layer */}
      <section className="py-24 px-4 md:px-8 bg-ivory">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute -inset-4 bg-gold/20 rounded-3xl transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800" 
              alt="Beautiful Indian Wedding Setup" 
              className="relative w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-10 -right-6 md:-right-10 bg-ivory p-6 md:p-8 rounded-2xl shadow-xl max-w-xs border border-rose-gold/20">
              <p className="font-heading italic text-xl text-burgundy mb-2">"Redefining moments of love."</p>
              <p className="text-sm font-semibold text-charcoal">— We__Aura Team</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-burgundy font-bold mb-6 relative inline-block w-max">
              Who We Are
              <span className="absolute -bottom-2 left-0 w-2/3 h-1 bg-gold rounded-full"></span>
            </h2>
            <div className="text-lg text-charcoal/80 space-y-5 leading-relaxed font-light mt-6">
              <p>
                At We__Aura, we believe that your special day should be a magical celebration built on effortless planning and timeless elegance.
              </p>
              <p>
                Operating across <strong>Lucknow, Unnao, and Jaipur</strong>, we merge modern editorial aesthetics with luxurious traditions. Our expert curators meticulously manage over 50 trusted vendors so you can focus solely on your joy.
              </p>
            </div>
            <div className="mt-10">
              <Link to="/our-story" className="group inline-flex items-center gap-2 text-burgundy font-medium text-lg hover:text-gold transition-colors">
                Read Our Story
                <span className="transform group-hover:translate-x-2 transition-transform">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-24 px-4 md:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-gold font-bold mb-4">Our Services</h2>
            <p className="text-ivory/70 text-lg md:text-xl font-light">Curated with love and executed with perfection</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer border hover:border-gold border-white/10 shadow-lg hover:shadow-[0_0_20px_rgba(201,169,110,0.3)] transition-all duration-300"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.img})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-transparent z-10 transition-colors duration-500"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-ivory z-20">
                  <div className="text-4xl mb-4 drop-shadow-md transform group-hover:-translate-y-2 transition-transform duration-500">{service.emoji}</div>
                  <h3 className="text-2xl font-heading font-semibold mb-2 group-hover:text-gold transition-colors drop-shadow-md">{service.name}</h3>
                  <div className="h-0 overflow-hidden group-hover:h-auto group-hover:mt-2 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                    <p className="text-sm md:text-base text-ivory/90 font-medium drop-shadow-md">
                      {service.tagline}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/services" className="inline-block px-10 py-4 border border-gold text-ivory rounded-full hover:bg-gold hover:text-charcoal transition-all duration-300 font-medium text-lg">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 bg-blush/30 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-burgundy font-bold mb-4">Love Stories We've Shared</h2>
            <p className="text-charcoal/70 text-lg">Hear what our beautiful couples have to say about their experience.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-rose-gold/10 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-charcoal/80 italic text-lg leading-relaxed flex-grow mb-8">
                  "{testimonial.text}"
                </p>
                <div className="flex flex-col border-t border-rose-gold/20 pt-6">
                  <h4 className="font-heading font-semibold text-burgundy text-xl">{testimonial.name}</h4>
                  <p className="text-sm text-charcoal/60 uppercase tracking-wider font-medium mt-1">{testimonial.city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Elegant Closing Quote */}
      <section className="py-20 bg-burgundy flex items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 w-full relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold opacity-30">
            <Heart size={64} fill="currentColor" />
          </div>
          <h2 className="text-3xl md:text-5xl font-heading text-ivory italic font-medium mt-8 leading-snug drop-shadow-md">
            "Your dream wedding starts <br className="hidden md:block"/> with the perfect team"
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4 hidden sm:flex">
            <div className="h-px bg-gold/50 flex-grow max-w-[80px]"></div>
            <div className="w-2 h-2 rounded-full bg-gold"></div>
            <div className="h-px bg-gold/50 flex-grow max-w-[80px]"></div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
