import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const vendors = [
  { name: 'Photographers & Selfie Booth', emoji: '📸', desc: 'Capture every perfect moment.', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800' },
  { name: 'DJs, Bands & Anchor', emoji: '🎤', desc: 'Keep the dance floor alive all night.', img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800' },
  { name: 'Makeup & Mehndi Artists', emoji: '🎨', desc: 'Look and feel your absolute best.', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' },
  { name: 'Decorators', emoji: '🌸', desc: 'Stunning floral and lighting setups.', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800' },
  { name: 'Caterers', emoji: '🍴', desc: 'Delicious menus customized for you.', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800' },
  { name: 'Rental Outfits', emoji: '👗', desc: 'Premium bridal and groom wear.', img: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800' },
  { name: 'Rental Jewellery', emoji: '💍', desc: 'Exquisite pieces to complete your look.', img: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800' },
  { name: 'Digital Invites', emoji: '✉️', desc: 'Beautiful paperless invitations.', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800' },
  { name: 'Venues & Lawns', emoji: '🏰', desc: 'Find the perfect place to tie the knot.', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800' },
];

export default function Services() {
  return (
    <div className="w-full bg-ivory">
      {/* Page Header */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600)' }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-heading text-ivory font-bold mb-4 drop-shadow-lg">
            Our Wedding Services
          </h1>
          <p className="text-lg md:text-xl text-ivory/90 max-w-2xl mx-auto font-light">
            Everything your special day deserves
          </p>
        </motion.div>
      </section>

      {/* Pre-Wedding Teaser Section */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-blush rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-heading text-burgundy font-bold mb-4">Pre-Wedding Shoots</h2>
            <p className="text-charcoal/80 mb-6 leading-relaxed">
              Capture your love story before the big day! We offer comprehensive pre-wedding packages including breathtaking locations, thematic setups, outfit guidance, and the best photographers & videographers in town.
            </p>
            <Link 
              to="/pre-wedding" 
              className="inline-block px-6 py-3 bg-burgundy text-ivory font-medium rounded-full w-max hover:bg-gold transition-colors duration-300"
            >
              Explore Pre-Wedding Options
            </Link>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:w-1/2 min-h-[300px] bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800)' }}
          ></motion.div>
        </div>
      </section>

      {/* Vendor Categories Grid */}
      <section className="py-16 px-4 md:px-8 bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading text-gold font-bold mb-4">Vendor Categories</h2>
            <p className="text-ivory/70 max-w-2xl mx-auto">Discover our trusted network of professionals ready to make your dream wedding a reality.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {vendors.map((vendor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group relative h-64 rounded-xl overflow-hidden cursor-pointer shadow-lg border-2 border-transparent hover:shadow-[0_0_20px_rgba(201,169,110,0.4)] hover:border-gold transition-all duration-300"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${vendor.img})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-3xl mb-2">{vendor.emoji}</span>
                  <h3 className="text-xl font-heading font-semibold text-ivory mb-1">{vendor.name}</h3>
                  <p className="text-sm text-ivory/70">{vendor.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 px-4 bg-gold text-charcoal text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Let's Plan Your Big Day</h2>
          <p className="text-lg md:text-xl mb-10 text-charcoal/80 font-medium">
            Tell us your requirements and we'll find the best vendors within your budget.
          </p>
          <a 
            href="https://wa.me/919115201070" 
            target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-burgundy text-ivory rounded-full font-semibold hover:bg-charcoal transition-colors shadow-lg"
          >
            Chat with our Wedding Planner
          </a>
        </motion.div>
      </section>
    </div>
  );
}
