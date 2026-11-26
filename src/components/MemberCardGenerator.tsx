import React, { useState } from 'react';
import { Shield, Sparkles, Download, CheckCircle2, ChevronLeft, ChevronRight, CreditCard, Award } from 'lucide-react';
import { EmblemBadge } from './EmblemBadge';

export const MemberCardGenerator: React.FC = () => {
  const [name, setName] = useState('Rahul Sharma');
  const [locality, setLocality] = useState('Indiranagar, Bengaluru');
  const [favPlayer, setFavPlayer] = useState('Lionel Messi & Lamine Yamal');
  const [tier, setTier] = useState<'Culer Member' | 'Soci Member'>('Soci Member');
  const [isDownloaded, setIsDownloaded] = useState(false);

  // Exact Member ID derived dynamically from member name
  const sanitizedName = (name.trim() || 'CULE').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const memberId = `FCB-BLR-${sanitizedName}-2026`;

  // Carousel of Shaun's Official Membership Card Designs
  const [activeCardSlide, setActiveCardSlide] = useState(0);
  const cardDesigns = [
    {
      id: 'design-front',
      title: "Shaun's Card Design • Official Front Face",
      badge: "FRONT FACE • MATTE FINISH",
      desc: "Deep Blaugrana navy with brushed gold foil lettering, metallic FCB Bengaluru crest, and embedded NFC chip.",
      gradient: "from-[#071328] via-[#091b3a] to-[#5a0022]",
      borderColor: "border-[#EDBB00]"
    },
    {
      id: 'design-back',
      title: "Shaun's Card Design • Official Rear Face",
      badge: "REAR FACE • BARCODE & SENYERA",
      desc: "Magnetic strip, individual member verification barcode, and official Catalan Senyera ribbon banner.",
      gradient: "from-[#0a182e] via-[#060e1a] to-[#040810]",
      borderColor: "border-[#004D98]"
    },
    {
      id: 'design-hologram',
      title: "Shaun's Card Design • Holographic Soci Edition",
      badge: "PREMIUM SOCI • HOLOGRAPHIC FOIL",
      desc: "Laser-engraved iridescent gold foil badge with anti-counterfeit security pattern for VIP matchday screening entry.",
      gradient: "from-[#1a1500] via-[#060e1a] to-[#3d0016]",
      borderColor: "border-[#EDBB00]"
    }
  ];

  const handleDownload = () => {
    setIsDownloaded(true);
    setTimeout(() => setIsDownloaded(false), 3000);
  };

  return (
    <div className="space-y-10">
      {/* 1. INTERACTIVE OFFICIAL MEMBERSHIP CARD BUILDER */}
      <div className="glass-panel-gold p-6 sm:p-10 rounded-3xl border border-[#EDBB00]/40 text-left space-y-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#004D98]/50 text-[#EDBB00] text-xs font-black uppercase tracking-widest mb-1">
              <CreditCard className="w-3.5 h-3.5" />
              <span>OFFICIAL FCB BENGALURU PVC CARD</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Official Physical Membership Card Details
            </h3>
            <p className="text-xs text-gray-300">
              Personalized with your exact name and unique laser-engraved ID for matchday entry and discounts.
            </p>
          </div>

          <span className="px-3.5 py-1 rounded-full bg-[#EDBB00]/20 border border-[#EDBB00] text-[#EDBB00] font-mono text-xs font-bold uppercase">
            ID Matches Member Name Exactly
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Input Controls */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Member Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm font-bold font-sans"
                placeholder="Your Full Name"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                  Bengaluru Locality
                </label>
                <input
                  type="text"
                  value={locality}
                  onChange={e => setLocality(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  placeholder="Indiranagar / Koramangala"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                  Membership Tier
                </label>
                <select
                  value={tier}
                  onChange={e => setTier(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#09152b] border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm font-bold"
                >
                  <option value="Soci Member">Soci Member (Premium Kit)</option>
                  <option value="Culer Member">Culer Member (Basic)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-1">
                Favorite Barça Player / Legend
              </label>
              <input
                type="text"
                value={favPlayer}
                onChange={e => setFavPlayer(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                placeholder="e.g. Lionel Messi, Lamine Yamal, Iniesta"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDownload}
                className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold uppercase tracking-wider text-xs hover:brightness-110 transition-all shadow-xl flex items-center justify-center space-x-2"
              >
                {isDownloaded ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Card Preview Saved!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Membership Card Pass</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Actual Physical Membership Card Visual */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl bg-gradient-to-br from-[#091830] via-[#060e1a] to-[#70002b] border-2 border-[#EDBB00] p-6 text-left shadow-2xl relative overflow-hidden select-none">
              {/* Top Senyera Accent Strip */}
              <div className="absolute top-0 inset-x-0 h-2 senyera-barca-strip-animated" />

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#EDBB00]/30 pb-4 relative z-10">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#004D98] border border-[#EDBB00] flex items-center justify-center p-0.5 shrink-0 overflow-hidden shadow-md">
                    <img
                      src="https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/fcb_logo_png_4x_vbndt1.png"
                      alt="FCB Crest"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-black text-white uppercase tracking-wider block leading-none">
                      FCB SUPPORTERS CLUB
                    </span>
                    <span className="text-[9px] text-[#EDBB00] font-extrabold tracking-widest uppercase">
                      BLAUGRANA BENGALURU
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#EDBB00] font-black uppercase bg-[#004D98]/60 px-2 py-0.5 rounded border border-[#EDBB00]/40 block">
                    {tier}
                  </span>
                  <span className="text-[8px] font-mono text-gray-400 block mt-0.5">VALID 2026/27</span>
                </div>
              </div>

              {/* Card Main Body */}
              <div className="py-5 space-y-4 relative z-10">
                <div>
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block">MEMBER NAME</span>
                  <p className="text-xl font-black text-white uppercase tracking-tight truncate font-sans">
                    {name || 'RAHUL SHARMA'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase block">MEMBERSHIP ID</span>
                    <span className="text-[#EDBB00] font-black truncate block">{memberId}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase block">CITY / REGION</span>
                    <span className="text-gray-200 font-bold truncate block">{locality || 'Bengaluru'}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 uppercase block">FAV PLAYER</span>
                    <span className="text-white font-bold text-[11px] truncate block max-w-[160px]">
                      {favPlayer || 'Lionel Messi'}
                    </span>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-[9px] text-[#EDBB00] block font-bold">NAMMA CLUB</span>
                    <span className="text-[10px] text-gray-400 block">EST. 2021</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Slogan */}
              <div className="pt-3 border-t border-[#EDBB00]/30 flex items-center justify-between text-[10px] font-mono text-[#EDBB00] relative z-10">
                <span className="font-bold uppercase tracking-widest">OFFICIAL SUPPORTER</span>
                <span className="font-serif italic font-bold">MÉS QUE UN CLUB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MEMBERSHIP CARD CAROUSEL (SHAUN'S CARD DESIGNS) */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#EDBB00]/40 text-left space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">
              OFFICIAL PHYSICAL CARD DESIGNS
            </span>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">
              Shaun's Membership Card Showcase
            </h3>
            <p className="text-xs text-gray-300">
              Browse the front, reverse, and holographic finishes designed for FC Barcelona Bengaluru members.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveCardSlide((prev) => (prev > 0 ? prev - 1 : cardDesigns.length - 1))}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#EDBB00] hover:bg-white/10 transition-all"
              aria-label="Previous Design"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-[#EDBB00] font-bold px-2">
              {activeCardSlide + 1} / {cardDesigns.length}
            </span>
            <button
              onClick={() => setActiveCardSlide((prev) => (prev < cardDesigns.length - 1 ? prev + 1 : 0))}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#EDBB00] hover:bg-white/10 transition-all"
              aria-label="Next Design"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Slide Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 space-y-3">
            <span className="px-3 py-1 rounded-full bg-[#004D98]/50 border border-[#EDBB00]/40 text-[#EDBB00] text-[10px] font-mono font-bold uppercase">
              {cardDesigns[activeCardSlide].badge}
            </span>
            <h4 className="text-xl font-black text-white uppercase tracking-tight">
              {cardDesigns[activeCardSlide].title}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              {cardDesigns[activeCardSlide].desc}
            </p>
            <div className="pt-2 flex items-center space-x-2 text-xs font-mono text-gray-400">
              <Award className="w-4 h-4 text-[#EDBB00]" />
              <span>Customized PVC finish with laser engraved member ID</span>
            </div>
          </div>

          <div className="md:col-span-7 flex justify-center">
            <div className={`w-full max-w-md rounded-3xl bg-gradient-to-br ${cardDesigns[activeCardSlide].gradient} border-2 ${cardDesigns[activeCardSlide].borderColor} p-6 sm:p-8 text-left shadow-2xl relative overflow-hidden transition-all duration-500`}>
              <div className="absolute top-0 inset-x-0 h-1.5 senyera-barca-strip" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#004D98] border border-[#EDBB00] p-1 flex items-center justify-center">
                    <img
                      src="https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/fcb_logo_png_4x_vbndt1.png"
                      alt="FCB Crest"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-black text-white uppercase block">FCB BENGALURU</span>
                    <span className="text-[9px] text-[#EDBB00] font-mono uppercase">OFFICIAL SUPPORTERS CLUB</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#EDBB00] font-bold">2026/27</span>
              </div>

              <div className="py-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 block uppercase">MEMBER</span>
                    <span className="text-lg font-black text-white uppercase font-sans">{name || 'RAHUL SHARMA'}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-gray-400 block uppercase">ID</span>
                    <span className="text-xs font-mono font-bold text-[#EDBB00]">{memberId}</span>
                  </div>
                </div>

                <div className="h-6 w-full rounded bg-white/5 border border-white/10 flex items-center px-3 justify-between text-[9px] font-mono text-gray-400">
                  <span>||||||| | ||||| ||||||| | |||</span>
                  <span>VERIFIED CULÉ</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#EDBB00]">
                <span>CUSTOMIZED PVC CARD</span>
                <span>MÉS QUE UN CLUB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
