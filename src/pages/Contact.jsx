import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Select City...',
    date: '',
    budget: '',
    message: '',
    services: []
  });

  const availableServices = [
    'Photography', 'Makeup', 'Decoration', 'Catering',
    'Outfits', 'Jewellery', 'DJ & Band', 'Digital Invites', 'Venues'
  ];

  const handleCheckboxChange = (service) => {
    setFormData(prev => {
      const services = prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct WhatsApp Message
    let text = `*New Request from We__Aura Website*%0A%0A`;
    text += `*Name:* ${formData.name}%0A`;
    text += `*Phone:* ${formData.phone}%0A`;
    text += `*City:* ${formData.city !== 'Select City...' ? formData.city : 'Not specified'}%0A`;
    text += `*Date:* ${formData.date}%0A`;
    text += `*Budget:* ${formData.budget}%0A%0A`;
    text += `*Services Needed:*%0A${formData.services.length > 0 ? formData.services.map(s => `- ${s}`).join('%0A') : 'Not specified'}%0A%0A`;
    if (formData.message) text += `*Message:*%0A${formData.message}`;

    window.open(`https://wa.me/919115201070?text=${text}`, '_blank');
  };

  return (
    <div className="w-full bg-ivory">
      {/* Contact Header */}
      <section className="pt-32 pb-16 px-4 bg-blush/60 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl mb-4"
        >
          🌹
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading text-burgundy font-bold mb-4"
        >
          Let's Plan Your Dream Day
        </motion.h1>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 flex flex-col gap-10"
          >
            {/* Intro Chatbot Bubble */}
            <div className="bg-white p-6 rounded-2xl rounded-tl-sm shadow-md border border-rose-gold/20 relative">
              <p className="text-charcoal/80 leading-relaxed text-sm md:text-base">
                Hello 💫 <strong>we__aura</strong> — we help you find the best vendors for weddings and events 🎉 Tell us your requirements and we'll share the best options within your budget 💍
              </p>
            </div>

            <div className="space-y-6 text-charcoal">
              <h3 className="text-2xl font-heading font-semibold text-burgundy mb-4">Get In Touch</h3>

              <a href="https://wa.me/919115201070" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                </div>
                <div>
                  <p className="text-sm text-charcoal/60">Chat with us on WhatsApp</p>
                  <p className="font-semibold text-lg group-hover:text-[#25D366] transition-colors">+91 9115201070</p>
                </div>
              </a>

              <a href="https://instagram.com/we__aura" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-full flex items-center justify-center shrink-0">
                  <InstagramIcon size={24} />
                </div>
                <div>
                  <p className="text-sm text-charcoal/60">Follow us on Instagram</p>
                  <p className="font-semibold text-lg group-hover:text-[#bc1888] transition-colors">@we__aura</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="w-12 h-12 bg-champagne text-burgundy rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-charcoal/60">Our Service Areas</p>
                  <p className="font-semibold text-lg">Lucknow | Unnao | Jaipur</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-7/12 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gold/10"
          >
            <h3 className="text-3xl font-heading text-burgundy font-bold mb-8">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Your Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Phone Number *</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Event City</label>
                  <select name="city" value={formData.city} onChange={handleInputChange} className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all">
                    <option disabled>Select City...</option>
                    <option>Lucknow</option>
                    <option>Unnao</option>
                    <option>Jaipur</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Event Date</label>
                  <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Services Needed</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableServices.map((service, index) => (
                    <label key={index} className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center justify-center w-5 h-5 border border-charcoal/30 rounded focus-within:ring-2 focus-within:ring-gold bg-white group-hover:border-gold transition-colors">
                        <input
                          type="checkbox"
                          className="w-full h-full opacity-0 absolute cursor-pointer"
                          checked={formData.services.includes(service)}
                          onChange={() => handleCheckboxChange(service)}
                        />
                        {formData.services.includes(service) && (
                          <svg className="w-3 h-3 text-gold pointer-events-none" viewBox="0 0 14 14" fill="none">
                            <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-charcoal/80 group-hover:text-charcoal transition-colors">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Budget Range</label>
                  <select name="budget" value={formData.budget} onChange={handleInputChange} className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all">
                    <option value="">Select Range...</option>
                    <option>Under ₹1 Lakh</option>
                    <option>₹1 - 3 Lakhs</option>
                    <option>₹3 - 5 Lakhs</option>
                    <option>₹5 Lakhs+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Additional Message</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows="4" className="w-full p-3 rounded-lg border border-charcoal/20 bg-ivory/50 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all resize-none" placeholder="Tell us more about your dream wedding..."></textarea>
                </div>
              </div>

              <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20bd5a] transition-colors shadow-lg shadow-[#25D366]/30 group">
                Submit Request via WhatsApp
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-charcoal">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227822.60371356923!2d80.77770172924532!3d26.84859648495782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1774592704801!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="We__Aura Location"
        ></iframe>
      </section>
    </div>
  );
}
