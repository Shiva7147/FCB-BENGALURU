import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Shield, Check, Users, Ticket, Flame, MessageCircle, Mail, Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import confetti from 'canvas-confetti';
import { useAdmin } from '../context/AdminContext';
import { useCart } from '../context/CartContext';
import { MemberCardGenerator } from '../components/MemberCardGenerator';

export const Join: React.FC = () => {
  const { membershipConfig } = useAdmin();
  const { addToCart } = useCart();

  const [selectedCulerSize, setSelectedCulerSize] = useState('M');
  const [selectedSociSize, setSelectedSociSize] = useState('L');
  const [addedTier, setAddedTier] = useState<string | null>(null);

  const culerPrice = (membershipConfig.culerPrice ?? 399) + (membershipConfig.sizePriceSlabs?.[selectedCulerSize] || 0);
  const sociPrice = (membershipConfig.sociPrice ?? 999) + (membershipConfig.sizePriceSlabs?.[selectedSociSize] || 0);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    locality: 'Indiranagar',
    favPlayer: '',
    tier: `Culer Member (₹${culerPrice})`
  });

  const handleAddMembershipToCart = (tier: 'Culer' | 'Soci') => {
    const isSoci = tier === 'Soci';
    const size = isSoci ? selectedSociSize : selectedCulerSize;
    const price = isSoci ? sociPrice : culerPrice;

    addToCart(
      {
        id: `membership-${tier.toLowerCase()}-${size}`,
        name: `FCB Bengaluru ${tier} Official Membership`,
        price: price,
        originalPrice: isSoci ? price + 300 : price + 100,
        description: `1-Year Official FCB Bengaluru ${tier} Membership Pass. Includes physical membership card, matchday discounts, and kit in size ${size}.`,
        imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg',
        category: 'Collectibles',
        sizes: membershipConfig.availableKitSizes || ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
        inStock: true,
        badge: `${tier.toUpperCase()} TIER`
      },
      size,
      1
    );

    setAddedTier(tier);
    setTimeout(() => setAddedTier(null), 1500);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#004D98', '#A50044', '#EDBB00']
      });
    } catch {}

    setSubmitted(true);
  };

  const benefits = [
    { title: 'Priority Screening Access & Discounts', desc: 'Get 48-hour priority booking access plus 10% off (Culer) or 25% off (Soci) on all El Clásico & UCL screening tickets.' },
    { title: 'Partner Venue F&B Savings', desc: 'Enjoy up to 10% off (Culer) or up to 15% off (Soci) on food and beverages at our official Bengaluru screening venues.' },
    { title: 'Official Merchandise Discounts', desc: 'Save 10% (Culer) or 15% (Soci) on official FCB Bengaluru scarves, kits, and limited-edition supporter drops.' },
    { title: 'Customized Physical PVC Card', desc: 'Every member receives an official FCB Bengaluru customized PVC membership card valid for 1 full year from purchase.' },
    { title: 'Exclusive Soci Goodie Kit & Table Reservations', desc: 'Soci members receive the official woven FCB Bengaluru scarf goodie kit plus priority table reservations (subject to availability).' },
    { title: 'Member-Only Broadcasts & Turf Priority', desc: 'Direct access to member-only announcements, weekend turf football sessions, and annual FCB Bengaluru galas.' }
  ];

  return (
    <div className="pt-24 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <SectionHeader
        badge="FCB BENGALURU MEMBERSHIP"
        title="FCB Bengaluru Official Membership"
        subtitle="Connect with Barcelona fans in Bengaluru for match screenings, turf games, chants, and unforgettable matchday nights."
      />

      {/* Member Names Rolling Wall (Placed right at the top of Membership) */}
      <div className="p-6 rounded-3xl bg-[#09152a] border border-[#EDBB00]/40 text-left space-y-4 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest">
            150+ CURRENT BENGALURU CULÉS MEMBERS & COUNTING
          </span>
          <span className="text-[10px] font-mono text-gray-400">ROLLING MEMBER WALL</span>
        </div>

        <div className="overflow-hidden relative py-2">
          <div className="animate-marquee whitespace-nowrap text-xs font-mono font-bold text-gray-300 flex space-x-6">
            <span>Rohan Sharma</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Ananya Hegde</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Karthik Venkat</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Rahul Menon</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Sneha Rao</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Aditya Nair</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Priya Sundaram</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Vikram Gowda</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Varun Kulkarni</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Amogh Kulkarni</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Ajinkya Patil</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Criston Barboza</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Sajjad Ali</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Vineet Raval</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Harroop Singh</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Aakash Sharma</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Nikhil Bhatt</span>
            <span className="text-[#EDBB00]">★</span>
            <span>Anudeep Challa</span>
          </div>
        </div>
      </div>

      {/* Membership Tiers Comparison (Culer vs Soci) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {/* Tier 1: Culer */}
        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">BASIC MEMBERSHIP</span>
                <h3 className="text-3xl font-black text-white uppercase mt-1">CULER MEMBER</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#004D98] text-[#EDBB00] font-mono text-xs font-black uppercase">
                Standard Tier
              </span>
            </div>

            <div className="mt-4 flex items-baseline space-x-2 border-b border-white/10 pb-4">
              <span className="text-4xl font-black text-[#EDBB00] font-mono">₹{culerPrice}</span>
              <span className="text-xs text-gray-400 font-mono">/ 1 Year Validity</span>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed mt-4">
              Essential membership for every Barça fan in Bengaluru. Join screening RSVPs, get 10% partner discounts, and your physical membership card.
            </p>

            <ul className="space-y-2.5 text-xs text-gray-200 font-sans mt-5">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span>Priority access to all match screenings</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span className="font-bold text-white">10% off screening tickets</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span>Up to 10% off F&B at partner venues</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span>10% off all official merchandise</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span>Member-only broadcasts & community updates</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-[#EDBB00] shrink-0" /><span>Customized PVC membership card delivered</span></li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10">
            <a
              href={`https://wa.me/919340923809?text=${encodeURIComponent(`Hi Aryaman, I want to join FCB Bengaluru as a Culer Member (₹${culerPrice})!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:brightness-110 transition-all shadow-xl"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Register via Aryaman's WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Tier 2: Soci */}
        <div className="glass-panel-gold p-8 rounded-3xl border-2 border-[#EDBB00] space-y-6 relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="absolute top-0 inset-x-0 h-1.5 senyera-barca-strip-animated" />
          
          <div>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">PREMIUM SUPPORTER TIER</span>
                <h3 className="text-3xl font-black text-white uppercase mt-1">SOCI MEMBER</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-mono text-xs font-black uppercase shadow-lg">
                VIP Official
              </span>
            </div>

            <div className="mt-4 flex items-baseline space-x-2 border-b border-white/10 pb-4">
              <span className="text-4xl font-black text-[#EDBB00] font-mono">₹{sociPrice}</span>
              <span className="text-xs text-gray-400 font-mono">/ 1 Year Validity</span>
            </div>

            {/* Exactly client specified copy */}
            <p className="text-sm text-gray-100 font-semibold leading-relaxed mt-4">
              Everything in Basic Membership, plus an exclusive goodie kit.
            </p>

            {/* Scarf Photo Showcase for Soci */}
            <div className="mt-5 rounded-2xl overflow-hidden border border-[#EDBB00]/60 relative aspect-[3/2] bg-black/40 shadow-xl group">
              <img
                src="https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg"
                alt="Official FCB Bengaluru Woven Scarf Goodie Kit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                <span className="text-[#EDBB00] font-black uppercase bg-[#004D98]/80 px-2.5 py-1 rounded">EXCLUSIVE WOVEN SCARF</span>
                <span className="text-white text-[11px] font-bold">INCLUDED IN SOCI KIT</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <a
              href={`https://wa.me/919340923809?text=${encodeURIComponent(`Hi Aryaman, I want to join FCB Bengaluru as a Soci Member (₹${sociPrice}) with the exclusive goodie kit!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-[#25D366] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:brightness-110 transition-all shadow-xl"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Register via Aryaman's WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Member Card Generator */}
      <MemberCardGenerator />

      {/* Physical Membership Card & Kit Visual Proof */}
      <div className="glass-panel-gold rounded-3xl p-8 sm:p-10 border border-[#EDBB00]/40 text-left space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">PHYSICAL MEMBER WELCOME KIT</span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">Your Physical FCB Bengaluru Member Card & Kit</h3>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-[#004D98] text-[#EDBB00] font-mono text-xs font-bold uppercase border border-[#EDBB00]/40">
            Delivered Across Bengaluru
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-3">
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
              Every Culer and Soci member receives a high-quality physical PVC membership card with laser-engraved member ID, valid for 1 full year. Soci members also receive the official woven FCB Bengaluru scarf and enamel badge set.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[#EDBB00] font-bold block">✓ Physical Card</span>
                <span className="text-gray-400 text-[10px]">Customized PVC card</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[#EDBB00] font-bold block">✓ Official Scarf</span>
                <span className="text-gray-400 text-[10px]">Double-layer woven scarf</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#EDBB00] shadow-2xl group w-full max-w-md aspect-[3/2] bg-black/40">
              <img
                src="https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg"
                alt="Official FCB Bengaluru Woven Scarf & Physical Member Kit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-transparent to-black/30 pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs font-mono font-bold text-white z-10">
                <span className="bg-[#A50044] px-2.5 py-1 rounded text-[#EDBB00]">OFFICIAL WOVEN SCARF</span>
                <span className="text-[#EDBB00]">1,500+ DELIVERED</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Member Experience Section */}
      <div className="glass-panel p-8 rounded-3xl border border-white/10 text-left space-y-6">
        <div className="border-l-4 border-l-[#A50044] pl-4">
          <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">MEMBER LIFE</span>
          <h3 className="text-2xl font-black text-white uppercase tracking-tight">What It Feels Like To Be A Member</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80" alt="Screening atmosphere" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-base font-black text-white uppercase">Front-Row Screening Passes</h4>
            <p className="text-xs text-gray-300 leading-relaxed">Priority venue entry, reserved front-row seats, and discounted cover charges at Indiranagar & Koramangala hubs.</p>
          </div>

          <div className="space-y-3">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80" alt="Turf football" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-base font-black text-white uppercase">Weekend 7v7 Turf Scrimmages</h4>
            <p className="text-xs text-gray-300 leading-relaxed">Put on the Blaugrana jersey and play friendly tiki-taka football every Sunday morning with fellow members.</p>
          </div>

          <div className="space-y-3">
            <div className="h-44 rounded-2xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=600&q=80" alt="Annual Gala" className="w-full h-full object-cover" />
            </div>
            <h4 className="text-base font-black text-white uppercase">Annual Galas & BBQ Meetups</h4>
            <p className="text-xs text-gray-300 leading-relaxed">Celebrate trophyless or treble seasons together at annual fan galas, AGM discussions, and community dinners.</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Benefits + Registration Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left 7 Cols: Benefits List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6 text-left">
            <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center space-x-2">
              <Shield className="w-5 h-5 text-[#EDBB00]" />
              <span>Membership Privileges & Community Access</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center space-x-2 text-[#EDBB00]">
                    <Check className="w-4 h-4 shrink-0" />
                    <h4 className="text-xs font-black uppercase text-white">{b.title}</h4>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed pl-6">{b.desc}</p>
                </div>
              ))}
            </div>

            {/* Rule #10 CTA Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/fcbbengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#EDBB00] text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-[#EDBB00]" />
                <span>Follow Instagram</span>
              </a>

              <a
                href="https://wa.me/919340923809?text=Hi%20Aryaman,%20I%20would%20like%20to%20join%20the%20FCB%20Bengaluru%20members%20community!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366]/30 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Message Aryaman on WhatsApp</span>
              </a>

              <a
                href="/contact"
                className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 text-gray-300 hover:text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 transition-all"
              >
                <Mail className="w-4 h-4 text-[#60A5FA]" />
                <span>Contact Core Team</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Registration Form */}
        <div id="registration-form" className="lg:col-span-5 scroll-mt-24">
          <div className="glass-panel p-8 rounded-3xl border border-[#EDBB00]/40 text-left space-y-6 shadow-xl relative overflow-hidden">
            {!submitted ? (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="flex items-center space-x-2 text-[#EDBB00] text-xs font-black uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" />
                  <span>FREE COMMUNITY REGISTRATION</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                  Register as a Member
                </h3>
                <p className="text-xs text-gray-300">
                  Fill out your details to join the Bengaluru Culés database and receive matchday screening passes.
                </p>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                    Select Membership Tier *
                  </label>
                  <select
                    value={formData.tier}
                    onChange={e => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09152b] border border-[#EDBB00]/40 text-white focus:outline-none focus:border-[#EDBB00] text-sm font-bold"
                  >
                    <option value="Culer Member (₹399)">Culer Member — ₹399 / Year (Basic Membership)</option>
                    <option value="Soci Member (₹999)">Soci Member — ₹999 / Year (Premium VIP + Scarf Kit)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anish Kumar"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                    Bengaluru Area / Locality
                  </label>
                  <select
                    value={formData.locality}
                    onChange={e => setFormData({ ...formData, locality: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#09152b] border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  >
                    <option value="Indiranagar">Indiranagar / Domlur</option>
                    <option value="Koramangala">Koramangala / HSR</option>
                    <option value="Whitefield">Whitefield / Marathahalli</option>
                    <option value="Central">Church Street / MG Road</option>
                    <option value="North">Yelahanka / Hebbal</option>
                    <option value="South">Jayanagar / JP Nagar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                    All-Time Favorite Barça Player
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lionel Messi, Ronaldinho, Iniesta, Lamine Yamal"
                    value={formData.favPlayer}
                    onChange={e => setFormData({ ...formData, favPlayer: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold uppercase tracking-wider text-sm hover:brightness-110 transition-all shadow-xl mt-2 flex items-center justify-center space-x-2"
                >
                  <span>Join Community</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EDBB00]/20 border border-[#EDBB00] text-[#EDBB00] flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white uppercase">Benvingut, Culé!</h3>
                <p className="text-xs text-gray-300">
                  Welcome to FC Barcelona Supporters Club Bengaluru, <strong className="text-[#EDBB00]">{formData.name}</strong>! Your registration for <strong className="text-white">{formData.tier}</strong> has been received.
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-left text-gray-300 font-mono space-y-1">
                  <p>• Tier: <span className="text-[#EDBB00]">{formData.tier}</span></p>
                  <p>• Area: {formData.locality}</p>
                  <p>• Phone: {formData.phone}</p>
                  <p>• Status: Pending Payment & Onboarding</p>
                </div>

                <a
                  href={`https://wa.me/919340923809?text=Hi%20Aryaman,%20I%20have%20registered%20for%20${encodeURIComponent(formData.tier)}.%20Name:%20${encodeURIComponent(formData.name)},%20Phone:%20${encodeURIComponent(formData.phone)},%20Area:%20${encodeURIComponent(formData.locality)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl bg-[#25D366] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:brightness-110 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Complete Payment With Aryaman on WhatsApp</span>
                </a>

                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 mt-2"
                >
                  Register Another Member
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
