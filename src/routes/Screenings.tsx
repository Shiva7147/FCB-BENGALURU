import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { ImageWithFallback } from '../components/PosterFallback';
import { useAdmin } from '../context/AdminContext';
import { Calendar, Clock, MapPin, Ticket, Trophy, Info, ExternalLink, FolderOpen, Images } from 'lucide-react';
import { YoutubeIcon } from '../components/SocialIcons';
import { extractDriveFolderId } from '../lib/store';

import { ScreeningHubPlanner } from '../components/ScreeningHubPlanner';

export const Screenings: React.FC = () => {
  const { screenings, screeningMedia } = useAdmin();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');
  const [showDriveEmbed, setShowDriveEmbed] = useState(false);

  const driveFolderId = extractDriveFolderId(screeningMedia.driveFolderUrl);

  const filteredScreenings = screenings.filter(sc => {
    if (filter === 'upcoming') return sc.isUpcoming;
    if (filter === 'past') return !sc.isUpcoming;
    return true;
  });

  return (
    <div className="pt-24 pb-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <SectionHeader
        badge="MATCHDAY SCREENINGS"
        title="FC Barcelona Live Screenings in Bengaluru"
        subtitle="Join fellow Culés in Bengaluru to watch Barça live under the lights with high-energy chants and passionate fan atmosphere."
      />

      {/* Screening Hub Route Planner */}
      <ScreeningHubPlanner />

      {/* Screening Photos Scroller & Google Drive Archive */}
      <section className="glass-panel-gold rounded-3xl p-6 sm:p-8 border border-[#EDBB00]/40 text-left space-y-6 shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#004D98]/50 text-[#EDBB00] text-[10px] font-black uppercase tracking-widest mb-1">
              <Images className="w-3.5 h-3.5" />
              <span>LIVE SCREENING GALLERY SCROLLER</span>
            </div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight">
              Matchday Screening Moments
            </h3>
            <p className="text-xs text-gray-300">
              Photos synced from our official FCB Bengaluru screening archive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {driveFolderId && (
              <button
                type="button"
                onClick={() => setShowDriveEmbed(prev => !prev)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                {showDriveEmbed ? 'Show Photo Scroller' : 'Browse Drive Folder'}
              </button>
            )}
            {screeningMedia.driveFolderUrl && (
              <a
                href={screeningMedia.driveFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 hover:brightness-110 transition-all shadow-lg"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Open Drive Album</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {showDriveEmbed && driveFolderId ? (
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-black/40">
            <iframe
              src={`https://drive.google.com/embeddedfolderview?id=${driveFolderId}#grid`}
              title="FCB Bengaluru Screening Photos Google Drive"
              className="w-full h-[420px] bg-white/95"
            />
          </div>
        ) : (
          <div className="overflow-hidden relative py-1">
            <div className="animate-marquee flex space-x-4 w-max">
              {[...screeningMedia.scrollerImages, ...screeningMedia.scrollerImages].map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="w-72 sm:w-80 aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-black/40 shrink-0 shadow-lg"
                >
                  <img
                    src={imgUrl}
                    alt={`FCB Bengaluru Screening Moment ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center space-x-2">
        <button
          onClick={() => setFilter('upcoming')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            filter === 'upcoming'
              ? 'bg-[#EDBB00] text-[#060e1a] shadow-lg'
              : 'bg-white/5 text-gray-300 hover:bg-white/10'
          }`}
        >
          Upcoming Screenings
        </button>
        <button
          onClick={() => setFilter('past')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            filter === 'past'
              ? 'bg-[#004D98] text-white shadow-lg'
              : 'bg-white/5 text-gray-300 hover:bg-white/10'
          }`}
        >
          Past Match Highlights
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            filter === 'all'
              ? 'bg-white/20 text-white shadow-lg'
              : 'bg-white/5 text-gray-300 hover:bg-white/10'
          }`}
        >
          All Screenings ({screenings.length})
        </button>
      </div>

      {/* Screenings Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredScreenings.map((sc) => (
          <div
            key={sc.id}
            className={`ticket-stub rounded-3xl overflow-hidden border transition-all duration-300 shadow-2xl flex flex-col justify-between ${
              sc.isUpcoming ? 'border-[#EDBB00]/60 hover:border-[#EDBB00]' : 'border-white/10 opacity-90'
            }`}
          >
            {/* Top Senyera Accent Strip */}
            <div className="senyera-barca-strip" />
            {/* Poster Header */}
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#071120]">
              <ImageWithFallback
                src={sc.poster}
                alt={sc.match}
                title={sc.match}
                subtitle={sc.competition}
                date={sc.date}
                className="w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md ${
                  sc.isUpcoming ? 'bg-[#A50044] text-white' : 'bg-gray-800 text-gray-300'
                }`}>
                  {sc.isUpcoming ? 'UPCOMING SCREENING' : 'COMPLETED SCREENING'}
                </span>
              </div>

              <div className="absolute bottom-4 right-4 bg-[#060e1a]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[11px] font-bold text-[#EDBB00] font-mono">
                {sc.rsvpCount} Culés Attending
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4 text-left flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs font-extrabold text-[#EDBB00] uppercase tracking-wider mb-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{sc.competition}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                  {sc.match}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
                  {sc.description}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/10 text-xs text-gray-200">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-[#EDBB00] shrink-0" />
                  <span><strong>Date:</strong> {sc.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#EDBB00] shrink-0" />
                  <span><strong>Timing:</strong> {sc.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#EDBB00] shrink-0" />
                  <span><strong>Venue:</strong> {sc.venue}</span>
                </div>
                {sc.entryFee && (
                  <div className="flex items-center space-x-2">
                    <Info className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    <span><strong>Entry Cover:</strong> {sc.entryFee}</span>
                  </div>
                )}
                {sc.phase && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#004D98]/50 border border-[#EDBB00]/40 text-[#EDBB00] text-[10px] font-mono font-bold uppercase">
                      {sc.phase}
                    </span>
                    {sc.capacity && (
                      <span className="text-[11px] font-mono text-gray-300">
                        {Math.max(0, sc.capacity - sc.rsvpCount)} / {sc.capacity} Seats Left
                      </span>
                    )}
                  </div>
                )}
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-[10px] text-gray-300 font-mono flex items-center justify-between">
                  <span className="text-[#EDBB00] font-bold">MEMBER PERK:</span>
                  <span>10% off for Culer · 25% off for Soci</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center space-x-3">
                {sc.isUpcoming ? (
                  <a
                    href={sc.ticketUrl || `https://wa.me/917676114227?text=${encodeURIComponent(`Hi FCB Bengaluru, I want to get tickets for ${sc.match} on ${sc.date}!`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] font-black text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg flex items-center justify-center space-x-2"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>GET TICKETS</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href="https://www.youtube.com/@HaanFootball"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                    <span>Watch Highlights on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
