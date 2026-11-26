import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { useAdmin } from '../context/AdminContext';
import {
  Trophy,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  Shield,
  Flame,
  Award,
  Star,
  Quote,
  MessageCircle,
  Shirt
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TacticalBoard } from '../components/TacticalBoard';

export const MatchDay: React.FC = () => {
  const { turfEvents } = useAdmin();
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [booked, setBooked] = useState(false);

  const handleSlotBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) return;

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#004D98', '#A50044', '#EDBB00']
      });
    } catch {}

    setBooked(true);
  };

  // Recent Match Results
  const matchResults = [
    {
      id: 'res-1',
      tournament: 'Bangalore Inter-Fan Club Derby',
      date: 'Sunday, Oct 12, 2026',
      venue: 'TurfPark Koramangala',
      homeTeam: 'FCB Bengaluru',
      awayTeam: 'Madridistas BLR',
      score: '4 - 2',
      result: 'W',
      scorers: 'Amogh (14\', 52\'), Ajinkya (38\'), Vikram (67\')',
      motm: 'Amogh Kulkarni'
    },
    {
      id: 'res-2',
      tournament: 'Koramangala 7v7 Champions Cup',
      date: 'Sunday, Sep 28, 2026',
      venue: 'Doff Turf Arena',
      homeTeam: 'FCB Bengaluru',
      awayTeam: 'Bengaluru Blues (CFC)',
      score: '3 - 1',
      result: 'W',
      scorers: 'Criston (22\'), Sajjad (45\'), Vineet (60\')',
      motm: 'Ajinkya Patil'
    },
    {
      id: 'res-3',
      tournament: 'City Supporters League',
      date: 'Sunday, Sep 14, 2026',
      venue: 'Indiranagar 5-a-Side Arena',
      homeTeam: 'FCB Bengaluru',
      awayTeam: 'Arsenal Bengaluru',
      score: '2 - 2',
      result: 'D',
      scorers: 'Harroop (31\'), Rahul (59\')',
      motm: 'Criston Barboza'
    },
    {
      id: 'res-4',
      tournament: 'Pre-Season Friendly Invitational',
      date: 'Sunday, Aug 30, 2026',
      venue: 'Yelahanka Turf Stadium',
      homeTeam: 'FCB Bengaluru',
      awayTeam: 'MUFC Bangalore Fan Club',
      score: '5 - 3',
      result: 'W',
      scorers: 'Amogh (11\', 29\'), Vineet (41\'), Aakash (54\'), Ajinkya (70\')',
      motm: 'Vineet Raval'
    }
  ];

  // Squad Roster
  const squadRoster = [
    { number: 1, name: 'Criston Barboza', position: 'Goalkeeper', role: 'Shot Stopper', foot: 'Right' },
    { number: 4, name: 'Sajjad Ali', position: 'Center Back', role: 'Ball Playing Defender', foot: 'Right' },
    { number: 3, name: 'Harroop Singh', position: 'Left Back', role: 'Inverted Wing Back', foot: 'Left' },
    { number: 2, name: 'Aakash Sharma', position: 'Right Back', role: 'Overlap Wing Back', foot: 'Right' },
    { number: 6, name: 'Ajinkya Patil', position: 'Central Midfielder', role: 'Midfield Pivot & Captain', foot: 'Right' },
    { number: 8, name: 'Vineet Raval', position: 'Attacking Midfielder', role: 'Tiki-Taka Playmaker', foot: 'Right' },
    { number: 10, name: 'Amogh Kulkarni', position: 'Forward / Winger', role: 'Top Scorer', foot: 'Both' },
    { number: 7, name: 'Anudeep Challa', position: 'Right Winger', role: 'Pace & Crosses', foot: 'Right' },
    { number: 11, name: 'Rahul Menon', position: 'Left Winger', role: 'Cut-Inside Specialist', foot: 'Left' },
    { number: 9, name: 'Vikram Gowda', position: 'Striker', role: 'Target Man & Finisher', foot: 'Right' }
  ];

  // Team Testimonials
  const teamTestimonials = [
    {
      id: 'tt-1',
      quote: "Putting on the FCB Bengaluru shirt and leading the boys on Sunday mornings is something special. We don't just kick the ball around — we play positional football, high press, and tiki-taka the Barça way.",
      player: "Ajinkya Patil",
      role: "Midfielder & Football Team Coordinator"
    },
    {
      id: 'tt-2',
      quote: "The energy in our squad matches the atmosphere at our screenings. When we beat the local Madrid and Chelsea supporters clubs in the Bangalore inter-fan league, the celebrations are unbelievable.",
      player: "Amogh Kulkarni",
      role: "Forward • Squad Top Scorer"
    },
    {
      id: 'tt-3',
      quote: "Whether you've played club football or just love having a kickabout with fellow Culés, there's a spot for you on our turf. One family on the pitch and off it.",
      player: "Criston Barboza",
      role: "Goalkeeper • Squad Veteran"
    }
  ];

  return (
    <div className="pt-24 pb-20 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. SECTION HEADER */}
      <SectionHeader
        badge="FCB BENGALURU FOOTBALL SQUAD"
        title="FC Barcelona Bengaluru Football Team"
        subtitle="Representing the Blaugrana crest on the turf pitches of Bangalore. 7v7 squads, inter-fan league rivalries, tiki-taka style, and weekly community kickabouts."
      />

      {/* 2. OFFICIAL TEAM JERSEY SHOWCASE */}
      <div className="glass-panel-gold rounded-3xl p-8 sm:p-12 border border-[#EDBB00]/40 text-left space-y-8 shadow-2xl relative overflow-hidden">
        <div className="senyera-barca-strip" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Jersey Image Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border-2 border-[#EDBB00] shadow-2xl group bg-gradient-to-b from-[#091830] to-[#040914] p-4">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-black/50">
                <img
                  src="https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=800&q=80"
                  alt="Official FCB Bengaluru Football Team Jersey"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060e1a] via-transparent to-black/30 pointer-events-none" />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#004D98]/90 border border-[#EDBB00]/50 text-[#EDBB00] text-[10px] font-mono font-bold uppercase tracking-wider">
                  OFFICIAL 2026/27 SQUAD KIT
                </div>
              </div>

              <div className="pt-3 text-center">
                <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-wider block">
                  NAMMA KANNASU, NAMMA CLUB
                </span>
                <p className="text-[11px] text-gray-300">Embroidered Crest · Breathable Athletic Mesh · Custom Squad Numbers</p>
              </div>
            </div>
          </div>

          {/* Jersey Specs & Team DNA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#004D98]/50 text-[#EDBB00] text-xs font-black uppercase tracking-widest">
              <Shield className="w-3.5 h-3.5" />
              <span>THE BLAUGRANA COLORS IN NAMMA BENGALURU</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-tight">
              Crafted For Bangalore Pitches. Inspired By Barcelona.
            </h2>

            <p className="text-sm text-gray-200 leading-relaxed font-sans">
              Our official FCB Bengaluru football squad competes in high-stakes city inter-fan tournaments, weekend turf scrimmages, and charity friendly cups across Koramangala, Indiranagar, and Yelahanka. Designed with authentic vertical Blaugrana stripes and the golden Senyera collar accent.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[#EDBB00] font-bold block">FORMAT</span>
                <span className="text-white text-sm font-black">7v7 & 5v5</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[#EDBB00] font-bold block">HOME GROUND</span>
                <span className="text-white text-sm font-black">TurfPark Koramangala</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
                <span className="text-[#EDBB00] font-bold block">SQUAD CAPTAIN</span>
                <span className="text-white text-sm font-black">Ajinkya Patil</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919148427488?text=Hi%20Ajinkya,%20I%20want%20to%20try%20out%20/%20join%20the%20FCB%20Bengaluru%20Football%20Team!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider hover:brightness-110 shadow-xl flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact Ajinkya (+91 91484 27488)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MATCH RESULTS & RECENT FORM */}
      <div className="space-y-6 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-l-4 border-l-[#A50044] pl-4">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">COMPETITIVE RECORD</span>
            <h3 className="text-3xl font-black text-white uppercase tracking-tight">Recent Match Results</h3>
            <p className="text-xs text-gray-300 mt-0.5">Bangalore Inter-Fan Club Derby fixtures & competitive match outcomes.</p>
          </div>

          <div className="flex items-center space-x-2 mt-2 sm:mt-0 font-mono text-xs">
            <span className="text-gray-400">RECENT FORM:</span>
            <span className="px-2 py-0.5 rounded bg-[#25D366] text-[#060e1a] font-black">W</span>
            <span className="px-2 py-0.5 rounded bg-[#25D366] text-[#060e1a] font-black">W</span>
            <span className="px-2 py-0.5 rounded bg-amber-500 text-[#060e1a] font-black">D</span>
            <span className="px-2 py-0.5 rounded bg-[#25D366] text-[#060e1a] font-black">W</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matchResults.map((m) => (
            <div
              key={m.id}
              className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-[#EDBB00]/50 transition-all space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#EDBB00] font-bold uppercase">{m.tournament}</span>
                <span className="text-gray-400">{m.date}</span>
              </div>

              {/* Scoreboard Block */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between text-center">
                <div className="flex-1">
                  <span className="text-sm font-black text-white uppercase block">{m.homeTeam}</span>
                  <span className="text-[10px] text-gray-400 font-mono">HOME</span>
                </div>

                <div className="px-4 py-1.5 rounded-xl bg-[#004D98]/60 border border-[#EDBB00]/50 text-xl font-black text-[#EDBB00] font-mono shrink-0">
                  {m.score}
                </div>

                <div className="flex-1">
                  <span className="text-sm font-black text-gray-300 uppercase block">{m.awayTeam}</span>
                  <span className="text-[10px] text-gray-400 font-mono">AWAY</span>
                </div>
              </div>

              <div className="text-xs font-mono space-y-1 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Goal Scorers:</span>
                  <span className="text-white font-bold">{m.scorers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Man of the Match:</span>
                  <span className="text-[#EDBB00] font-bold">{m.motm}</span>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <span>Ground:</span>
                  <span>{m.venue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. SQUAD ROSTER (TEAM MEMBERS LIST) */}
      <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 text-left space-y-6 shadow-2xl">
        <div className="border-l-4 border-l-[#EDBB00] pl-4">
          <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">OFFICIAL ROSTER</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Team Squad Members</h3>
          <p className="text-xs text-gray-300">The Culés representing Bengaluru on the football pitch.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {squadRoster.map((player) => (
            <div
              key={player.number}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#EDBB00] transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-[#EDBB00] font-mono group-hover:scale-110 transition-transform">
                  #{player.number}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#004D98]/60 text-gray-200 uppercase">
                  {player.position.split(' ')[0]}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-black text-white uppercase leading-snug group-hover:text-[#EDBB00] transition-colors">
                  {player.name}
                </h4>
                <p className="text-[11px] text-[#EDBB00] font-mono mt-0.5">{player.role}</p>
                <p className="text-[10px] text-gray-400 font-mono mt-0.5">Foot: {player.foot}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. TEAM TESTIMONIALS */}
      <div className="space-y-6 text-left">
        <div className="border-l-4 border-l-[#A50044] pl-4">
          <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">FROM THE SQUAD</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Team Testimonials</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamTestimonials.map((tt) => (
            <div
              key={tt.id}
              className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <Quote className="w-8 h-8 text-[#EDBB00] opacity-80" />
                <p className="text-xs sm:text-sm text-gray-200 font-serif italic leading-relaxed">
                  "{tt.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 font-sans">
                <span className="text-sm font-black text-white uppercase block">{tt.player}</span>
                <span className="text-[11px] font-mono text-[#EDBB00] block mt-0.5">{tt.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. TACTICAL BOARD */}
      <div className="space-y-4 text-left">
        <div className="border-l-4 border-l-[#004D98] pl-4">
          <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">TACTICAL PLAYBOOK</span>
          <h3 className="text-2xl font-black text-white uppercase tracking-tight">Interactive Matchday Pitch Board</h3>
        </div>
        <TacticalBoard />
      </div>

      {/* 7. WEEKEND TURF SESSIONS & PLAYER SLOT BOOKING */}
      <div className="space-y-6 text-left">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-l-4 border-l-[#EDBB00] pl-4">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] font-bold uppercase tracking-widest block">JOIN THE MATCHES</span>
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">Upcoming Turf Kickabouts</h3>
            <p className="text-xs text-gray-300">Book your slot for weekly weekend friendly sessions with fellow Bengaluru Culés.</p>
          </div>

          <a
            href="https://wa.me/919148427488?text=Hi%20Ajinkya,%20I%20want%20to%20register%20for%20the%20upcoming%20weekend%20turf%20session!"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 sm:mt-0 px-4 py-2 rounded-xl bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] font-mono text-xs font-bold uppercase hover:bg-[#25D366]/30 transition-all flex items-center space-x-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Ajinkya (+91 91484 27488)</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {turfEvents.map((evt) => {
            const slotsLeft = evt.slotsTotal - evt.slotsTaken;
            return (
              <div
                key={evt.id}
                className="glass-panel-blaugrana p-8 rounded-3xl border border-white/10 hover:border-[#EDBB00]/50 transition-all text-left space-y-5 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 rounded-full bg-[#004D98]/60 border border-[#EDBB00]/40 text-[#EDBB00] text-xs font-black uppercase font-mono">
                      {evt.format}
                    </span>
                    <span className="text-xs text-gray-300 font-mono">
                      {slotsLeft > 0 ? `${slotsLeft} Slots Remaining` : 'FULL HOUSE'}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black text-white uppercase tracking-tight">
                    {evt.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                <div className="space-y-2 py-3 border-y border-white/10 text-xs text-gray-200 font-medium">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-[#EDBB00]" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-[#EDBB00]" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#EDBB00]" />
                    <span>{evt.venue}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedEventId(evt.id)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-md"
                >
                  Register Player Slot
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slot Booking Modal */}
      {selectedEventId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#071120] border border-[#EDBB00]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full text-left space-y-4">
            {!booked ? (
              <form onSubmit={handleSlotBooking} className="space-y-4">
                <h3 className="text-xl font-black text-white uppercase">
                  Register for Turf Game
                </h3>
                <p className="text-xs text-gray-300">
                  Secure your slot for the weekend session. Bring your boots and Blaugrana shirt!
                </p>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                    Player Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Singh"
                    value={bookingName}
                    onChange={e => setBookingName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase mb-1">
                    WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={bookingPhone}
                    onChange={e => setBookingPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#EDBB00] text-sm"
                  />
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedEventId(null)}
                    className="flex-1 py-3 rounded-xl bg-white/10 text-white font-bold text-xs uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-black text-xs uppercase"
                  >
                    Confirm Slot
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-4 py-4">
                <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                <h4 className="text-xl font-black text-white uppercase">
                  Slot Confirmed!
                </h4>
                <p className="text-xs text-gray-300">
                  See you on the pitch, <strong className="text-white">{bookingName}</strong>. Match coordinator Ajinkya will send location details on WhatsApp.
                </p>
                <button
                  onClick={() => {
                    setSelectedEventId(null);
                    setBooked(false);
                    setBookingName('');
                    setBookingPhone('');
                  }}
                  className="w-full py-3 rounded-xl bg-white/10 text-white font-bold text-xs uppercase"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
