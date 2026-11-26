import React, { useState } from 'react';
import { Flame, Vote, Users, Sparkles, CheckCircle2, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Screening } from '../types';

interface PollOption {
  id: string;
  formation: string;
  lineup: string;
  votes: number;
  color: string;
}

interface LiveMatchHypeProps {
  match?: Screening;
}

export const LiveMatchHype: React.FC<LiveMatchHypeProps> = ({ match }) => {
  const matchTitle = match ? match.match : 'FC Barcelona vs Real Madrid';
  const competition = match ? match.competition : 'La Liga • El Clásico';

  const [options, setOptions] = useState<PollOption[]>([
    {
      id: 'opt-1',
      formation: '4-3-3 Attacking (Flick Classic)',
      lineup: 'Lamine Yamal • Lewandowski • Raphinha | Pedri • Casadó • Dani Olmo',
      votes: 184,
      color: 'from-[#EDBB00] to-[#B8860B]'
    },
    {
      id: 'opt-2',
      formation: '4-2-3-1 High Press Control',
      lineup: 'Yamal • Lewandowski • Ferran | Pedri • Frenkie de Jong • Gavi',
      votes: 112,
      color: 'from-[#004D98] to-[#002855]'
    },
    {
      id: 'opt-3',
      formation: '4-3-3 Speed Counter',
      lineup: 'Lamine Yamal • Pau Víctor • Raphinha | Fermín López • De Jong • Pedri',
      votes: 79,
      color: 'from-[#A50044] to-[#500021]'
    },
    {
      id: 'opt-4',
      formation: '3-4-3 Overload Dynamic',
      lineup: 'Balde • Koundé • Cubarsí | Casadó • Pedri • Olmo • Gavi | Front Three',
      votes: 56,
      color: 'from-[#25D366] to-[#128C7E]'
    }
  ]);

  const [votedOptionId, setVotedOptionId] = useState<string | null>(null);

  const totalVotes = options.reduce((sum, o) => sum + o.votes, 0);

  const handleVote = (id: string) => {
    if (votedOptionId) return;
    setVotedOptionId(id);
    setOptions(prev =>
      prev.map(o => (o.id === id ? { ...o, votes: o.votes + 1 } : o))
    );
    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    } catch (e) {}
  };

  return (
    <div className="glass-panel-gold p-6 sm:p-10 rounded-3xl border border-[#EDBB00]/40 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#A50044] text-white text-xs font-black uppercase tracking-widest mb-1">
            <Flame className="w-3.5 h-3.5" />
            <span>TACTICAL FAN VOTE • {competition}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Predicted Starting XI Voting: {matchTitle}
          </h3>
        </div>

        {/* Live Counter Badge */}
        <div className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white/5 border border-[#EDBB00]/40 text-xs font-mono">
          <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
          <span className="text-[#EDBB00] font-bold">MATCHDAY LINEUP VOTING ACTIVE</span>
        </div>
      </div>

      {/* Poll Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-300 font-bold uppercase">
            Vote for your predicted / preferred starting lineup for {matchTitle}:
          </span>
          <span className="text-xs font-mono text-[#EDBB00] font-bold">
            {totalVotes} Culés Voted
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {options.map((opt) => {
            const percentage = Math.round((opt.votes / totalVotes) * 100);
            const isVoted = votedOptionId === opt.id;

            return (
              <button
                key={opt.id}
                onClick={() => handleVote(opt.id)}
                disabled={!!votedOptionId}
                className={`p-4 rounded-2xl border transition-all relative overflow-hidden text-left ${
                  isVoted
                    ? 'border-[#EDBB00] bg-[#004D98]/40 shadow-xl'
                    : votedOptionId
                    ? 'border-white/5 bg-white/5 opacity-80 cursor-default'
                    : 'border-white/10 bg-white/5 hover:border-[#EDBB00]/60 hover:bg-white/10'
                }`}
              >
                {/* Background Progress Fill */}
                <div
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${opt.color} opacity-25 transition-all duration-500 pointer-events-none`}
                  style={{ width: `${percentage}%` }}
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <span className="text-sm font-black text-white uppercase block">
                      {opt.formation}
                    </span>
                    <p className="text-[11px] text-gray-300 font-mono leading-tight">
                      {opt.lineup}
                    </p>
                    <span className="text-[10px] font-mono text-[#EDBB00] font-bold block pt-1">
                      {opt.votes} Votes
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <span className="text-base font-black text-[#EDBB00] font-mono">
                      {percentage}%
                    </span>
                    {isVoted && <CheckCircle2 className="w-5 h-5 text-[#25D366]" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
