import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/PosterFallback';
import { MarqueeScroller } from '../components/MarqueeScroller';
import { MatchCountdown } from '../components/MatchCountdown';
import { LiveMatchHype } from '../components/LiveMatchHype';
import { PastLegendaryScreenings } from '../components/PastLegendaryScreenings';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { useAdmin } from '../context/AdminContext';
import { Screening } from '../types';
import { Ticket, ExternalLink } from 'lucide-react';

const HERO_SCREENING_IMG = 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg';

const OUR_NIGHTS_IMAGES = [
  {
    src: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/y4tebycfhsc7rqfzjwid.jpg',
    alt: 'Midnight Kickoff Atmosphere — FCB Bengaluru'
  },
  {
    src: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/sop8nu41t5eaejbvysnb.jpg',
    alt: 'Match Day Goal Reaction Under The Lights'
  },
  {
    src: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/kcucfn9dszn85jerhczz.jpg',
    alt: 'Atlético Madrid Screening — Full House'
  },
  {
    src: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/uxvhweiprwy6kb9j1yeo.jpg',
    alt: 'FCB Bengaluru & FC Barcelona Scarves Raised'
  }
];

export const Home: React.FC = () => {
  const { screenings, announcements, gallery, coreMembers } = useAdmin();
  const [activeRSVPScreening, setActiveRSVPScreening] = useState<Screening | null>(null);

  const upcomingScreenings = screenings.filter(s => s.isUpcoming);
  const nextMatch = upcomingScreenings.length > 0 ? upcomingScreenings[0] : screenings[0];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_SCREENING_IMG}
            alt="Bengaluru Culés Matchday Screening"
            className="w-full h-full object-cover object-center filter brightness-65 contrast-110 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-[#0A0A1A]/75 to-[#0A0A1A]/80" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#004D98]/60 border border-[#EDBB00]/50 text-[#EDBB00] text-xs font-black uppercase tracking-widest shadow-2xl">
            FC BARCELONA SUPPORTERS CLUB BENGALURU • EST. 2021
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[1.05] max-w-4xl mx-auto drop-shadow-2xl font-mono">
            NAMMA KANNASU, NAMMA CLUB <br />
            <span className="text-gold-gradient font-sans">MÉS QUE UN CLUB UNDER THE LIGHTS</span>
          </h1>

          <p className="text-base sm:text-xl text-gray-200 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md">
            Bengaluru's home for FC Barcelona fans. We bleed blaugrana in the heart of India's garden city.
          </p>

          {/* 4 Core Commercial & Community CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto pt-2">
            <Link
              to="/membership"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] via-[#F3C623] to-[#B8860B] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-2xl shadow-[#EDBB00]/30 text-center"
            >
              Become a Member
            </Link>

            <Link
              to="/screenings"
              className="px-6 py-3.5 rounded-xl bg-[#004D98]/80 hover:bg-[#004D98] border border-[#EDBB00]/50 text-white font-extrabold text-xs uppercase tracking-wider transition-all text-center"
            >
              Upcoming Events
            </Link>

            <Link
              to="/football-team"
              className="px-6 py-3.5 rounded-xl bg-[#A50044]/80 hover:bg-[#A50044] border border-[#EDBB00]/50 text-white font-extrabold text-xs uppercase tracking-wider transition-all text-center"
            >
              Turf & Football Sessions
            </Link>

            <Link
              to="/shop"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-xs uppercase tracking-wider transition-all text-center"
            >
              Buy our Merch
            </Link>
          </div>

          {/* Social Proof Stats Bar */}
          <div className="pt-6 border-t border-white/15 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-black/40 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-black text-[#EDBB00] font-mono block">10,000+</span>
              <span className="text-[10px] sm:text-xs text-gray-300 font-bold uppercase tracking-wider">Culers</span>
            </div>
            <div className="bg-black/40 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono block">150+</span>
              <span className="text-[10px] sm:text-xs text-gray-300 font-bold uppercase tracking-wider">Members</span>
            </div>
            <div className="bg-black/40 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-black text-[#A50044] font-mono block">100+</span>
              <span className="text-[10px] sm:text-xs text-gray-300 font-bold uppercase tracking-wider">Events</span>
            </div>
            <div className="bg-black/40 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-black text-[#EDBB00] font-mono block">{new Date().getFullYear() - 2021} Years</span>
              <span className="text-[10px] sm:text-xs text-gray-300 font-bold uppercase tracking-wider">Active (Est. 2021)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THIS IS HOW WE DO MATCHDAY (Rule #3 Timeline) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
        <div className="border-l-4 border-l-[#A50044] pl-4 space-y-1">
          <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">MATCHDAY ROUTINE</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">THIS IS HOW WE DO MATCHDAY</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-mono text-[#EDBB00] font-bold">01 • PRE-MATCH</span>
            <h3 className="text-lg font-black text-white uppercase">MEET THE CULÉS</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Arriving at Indiranagar or Koramangala venues early. Meeting fellow fans, ordering food, and settling in.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-mono text-[#EDBB00] font-bold">02 • BUILD-UP</span>
            <h3 className="text-lg font-black text-white uppercase">SCARVES & CHANTS</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Scarves up, jerseys on, and flags waving as the lineup is announced. Cant del Barça echoes through the venue.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-mono text-[#EDBB00] font-bold">03 • KICK-OFF</span>
            <h3 className="text-lg font-black text-white uppercase">90 MINUTES TOGETHER</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Cheering every pass, gasping at chances, and exploding in celebration for every goal.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-xs font-mono text-[#EDBB00] font-bold">04 • FULL-TIME</span>
            <h3 className="text-lg font-black text-white uppercase">ONE FAMILY</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Win or lose, we stay together. Post-match discussions, photos, and planning for the next kickoff.
            </p>
          </div>
        </div>
      </section>

      {/* 3. NEXT MATCH EVENT POSTER STYLE (Rule #8) */}
      {nextMatch && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="ticket-stub rounded-3xl p-6 sm:p-10 border border-[#EDBB00]/60 shadow-2xl text-left space-y-6">
            <div className="senyera-barca-strip" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <span className="text-xs font-mono text-[#EDBB00] font-bold tracking-widest uppercase">
                MATCHDAY PASS • {nextMatch.competition}
              </span>
              <span className="text-xs text-gray-300 font-mono">BENGALURU SCREENING</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                  {nextMatch.match}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {nextMatch.description}
                </p>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-200 grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-gray-400 block">DATE</span>
                    <span className="text-white font-bold">{nextMatch.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">KICKOFF</span>
                    <span className="text-[#EDBB00] font-bold">{nextMatch.time}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-400 block">VENUE</span>
                    <span className="text-white font-bold">{nextMatch.venue}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 text-center">
                <MatchCountdown />
                <a
                  href={nextMatch.ticketUrl || `https://wa.me/917676114227?text=${encodeURIComponent(`Hi FCB Bengaluru, I want to get tickets for ${nextMatch.match} on ${nextMatch.date}!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-black text-sm uppercase tracking-wider hover:brightness-110 shadow-xl flex items-center justify-center space-x-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>GET TICKETS</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Live Matchday Hype & Predicted Line-up Voting */}
          <LiveMatchHype match={nextMatch} />
        </section>
      )}

      {/* 4. PAST LEGENDARY SCREENINGS SHOWCASE */}
      <PastLegendaryScreenings />

      {/* 5. MEMBER TESTIMONIALS (Replacing Bengaluru Culers section) */}
      <TestimonialsSection />

      {/* 6. WHY WE SHOW UP SECTION (Rule #20) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8">
        <div className="border-l-4 border-l-[#EDBB00] pl-4 space-y-1">
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">OUR PHILOSOPHY</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">WHY WE SHOW UP.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h3 className="text-xl font-black text-[#EDBB00] uppercase">FOR THE FOOTBALL.</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              The match nights, the goals, the high-pressure moments, and the comebacks we experience side by side.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h3 className="text-xl font-black text-white uppercase">FOR THE PEOPLE.</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              The lifelong friends we met simply because we showed up wearing the same Blaugrana jersey in Bengaluru.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h3 className="text-xl font-black text-[#A50044] uppercase">FOR THE MOMENTS.</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              The late-night screening celebrations that we'll still laugh and talk about years down the road.
            </p>
          </div>
        </div>
      </section>

      {/* 7. MARQUEE STRIP */}
      <MarqueeScroller
        phrases={['MÉS QUE UN CLUB', 'FORÇA BARÇA', 'BLAUGRANA BENGALURU', 'CULÉS IN BENGALURU', 'MATCH DAY']}
        variant="gold"
      />

      {/* 8. OUR NIGHTS EDITORIAL PHOTO WALL (Rule #7) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">AUTHENTIC MATCHDAY MEMORIES</span>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">OUR NIGHTS</h2>
            <p className="text-xs text-gray-300 mt-1">Some memories are better experienced together.</p>
          </div>
          <Link to="/gallery" className="text-xs font-extrabold text-[#EDBB00] uppercase hover:underline mt-2 sm:mt-0">
            View All Photos →
          </Link>
        </div>

        {/* Asymmetric Editorial Photo Wall */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 h-80 rounded-2xl overflow-hidden border border-white/10">
            <img src={OUR_NIGHTS_IMAGES[0].src} alt={OUR_NIGHTS_IMAGES[0].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:col-span-4 h-80 rounded-2xl overflow-hidden border border-white/10">
            <img src={OUR_NIGHTS_IMAGES[1].src} alt={OUR_NIGHTS_IMAGES[1].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:col-span-4 h-64 rounded-2xl overflow-hidden border border-white/10">
            <img src={OUR_NIGHTS_IMAGES[2].src} alt={OUR_NIGHTS_IMAGES[2].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:col-span-8 h-64 rounded-2xl overflow-hidden border border-white/10">
            <img src={OUR_NIGHTS_IMAGES[3].src} alt={OUR_NIGHTS_IMAGES[3].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* 8. THE CULÉ WALL (Rule #12 Supporter Quotes) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
        <div className="border-l-4 border-l-[#A50044] pl-4">
          <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">SUPPORTER VOICES</span>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight">THE CULÉ WALL</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 font-serif italic space-y-3">
            <p className="text-sm text-white">"Win or lose, we show up. That's what being a Culé in Bengaluru is about."</p>
            <span className="text-[10px] font-sans font-bold text-[#EDBB00] uppercase block not-italic">— Rahul, Indiranagar</span>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 font-serif italic space-y-3">
            <p className="text-sm text-white">"Bengaluru feels different on Barça match nights. You walk in and it's home."</p>
            <span className="text-[10px] font-sans font-bold text-[#EDBB00] uppercase block not-italic">— Ananya, Koramangala</span>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 font-serif italic space-y-3">
            <p className="text-sm text-white">"Football brought us together. The community kept us together."</p>
            <span className="text-[10px] font-sans font-bold text-[#EDBB00] uppercase block not-italic">— Karthik, HSR Layout</span>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 font-serif italic space-y-3">
            <p className="text-sm text-white">"Més que un club isn't just a motto. We live it in Bangalore."</p>
            <span className="text-[10px] font-sans font-bold text-[#EDBB00] uppercase block not-italic">— Priya, Whitefield</span>
          </div>
        </div>
      </section>

      {/* 9. THE PEOPLE BEHIND THE PASSION (Rules #14 & #15) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#EDBB00] uppercase tracking-widest block">COMMUNITY LEADERSHIP</span>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">THE PEOPLE BEHIND THE PASSION</h2>
            <p className="text-xs text-gray-300 mt-1">A supporters club is only as strong as the people who show up for it.</p>
          </div>
          <Link to="/core-members" className="text-xs font-extrabold text-[#EDBB00] uppercase hover:underline">
            View All Cards →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreMembers.slice(0, 4).map((m) => (
            <Link key={m.id} to="/core-members" className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#EDBB00] transition-all block">
              <img src={m.imageUrl} alt={m.name} className="w-16 h-16 rounded-xl object-cover border border-[#EDBB00] mb-3" />
              <h4 className="text-base font-black text-white uppercase">{m.name}</h4>
              <p className="text-xs text-[#EDBB00] font-mono font-bold mt-0.5">{m.role}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. FINAL COMMUNITY CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-10 sm:p-14 text-center space-y-6 bg-gradient-to-r from-[#004D98] via-[#060e1a] to-[#A50044] border border-[#EDBB00]/40 shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              See you under the lights.
            </h2>
            <p className="text-xs sm:text-sm text-gray-200">
              Join the official FC Barcelona Supporters Club Bengaluru community for match screenings, turf football, and matchday gatherings.
            </p>
            <div className="pt-4">
              <a
                href="https://www.instagram.com/fcbbengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold text-sm uppercase tracking-wider hover:brightness-110 transition-all shadow-xl"
              >
                Join the Barça Bengaluru Community
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
