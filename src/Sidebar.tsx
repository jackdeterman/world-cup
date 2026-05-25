import { teams, getFlag, getFlagUrl } from './data';
import type { RouteResult } from './solver';

interface Props {
  startLocation: [number, number] | null;
  alpha: number;
  onAlphaChange: (v: number) => void;
  routeResult: RouteResult | null;
  onClearStart: () => void;
  hoveredTeam: number | null;
  onHoverTeam: (idx: number | null) => void;
}

function formatDistance(miles: number): string {
  return miles.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

function formatTime(hours: number): string {
  const days = Math.floor(hours / 24);
  const h = Math.round(hours % 24);
  if (days === 0) return `${h}h`;
  return `${days}d ${h}h`;
}

export default function Sidebar({
  startLocation,
  alpha,
  onAlphaChange,
  routeResult,
  onClearStart,
  hoveredTeam,
  onHoverTeam,
}: Props) {
  const alphaLabel =
    alpha < 0.15
      ? 'Optimizing for shortest distance'
      : alpha > 0.85
        ? 'Visiting lowest-ranked teams first'
        : alpha < 0.4
          ? 'Leaning toward shorter distance'
          : alpha > 0.6
            ? 'Leaning toward ranking priority'
            : 'Balanced distance & ranking';

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-navy-900 text-gray-100 border-r border-navy-700">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-navy-700">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fifa-teal to-fifa-gold flex items-center justify-center text-xs font-extrabold text-navy-950">
            WC
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white leading-tight">
              FIFA World Cup 2026
            </h1>
            <p className="text-xs text-gray-400 font-medium">
              Base Camp Tour Planner
            </p>
          </div>
        </div>
      </div>

      {/* Starting Location */}
      <div className="px-5 py-4 border-b border-navy-700">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Starting Location
        </h2>
        {startLocation ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-fifa-red" />
              <span className="text-sm font-medium text-gray-200">
                {startLocation[0].toFixed(3)}°, {startLocation[1].toFixed(3)}°
              </span>
            </div>
            <button
              onClick={onClearStart}
              className="text-[11px] text-gray-400 hover:text-gray-200 font-medium transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-400 flex items-center gap-2">
            <svg className="w-4 h-4 text-fifa-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Click anywhere on the map
          </p>
        )}
      </div>

      {/* Optimization Slider */}
      <div className="px-5 py-4 border-b border-navy-700">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">
          Route Optimization
        </h2>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={alpha}
          onChange={e => onAlphaChange(parseFloat(e.target.value))}
        />
        <div className="flex justify-between mt-1.5 text-[10px] text-gray-500 font-medium">
          <span className="text-fifa-teal">Shortest Distance</span>
          <span className="text-fifa-gold">Ranking Priority</span>
        </div>
        <p className="text-xs text-gray-400 mt-2 text-center">{alphaLabel}</p>
      </div>

      {/* Route Stats */}
      {routeResult && (
        <div className="px-5 py-4 border-b border-navy-700">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-semibold">Distance</p>
              <p className="text-base font-bold text-white">
                {formatDistance(routeResult.totalDistance)}
                <span className="text-[10px] text-gray-400 font-normal ml-0.5">mi</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-semibold">Drive Time</p>
              <p className="text-base font-bold text-white">
                {formatTime(routeResult.estimatedHours)}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-semibold">Stops</p>
              <p className="text-base font-bold text-white">
                {routeResult.stops.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stop List */}
      <div className="flex-1 overflow-y-auto sidebar-scroll">
        {routeResult ? (
          <div className="py-2">
            {routeResult.stops.map((teamIdx, stopIdx) => {
              const team = teams[teamIdx];
              const isHovered = hoveredTeam === teamIdx;
              const segDist = routeResult.segmentDistances[stopIdx];
              return (
                <div
                  key={team.code}
                  className={`px-5 py-2.5 flex items-start gap-3 cursor-default transition-colors ${
                    isHovered ? 'bg-navy-800/80' : 'hover:bg-navy-800/40'
                  }`}
                  onMouseEnter={() => onHoverTeam(teamIdx)}
                  onMouseLeave={() => onHoverTeam(null)}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5"
                    style={{
                      background: `hsl(${190 - (stopIdx / routeResult.stops.length) * 160}, 80%, 45%)`,
                    }}
                  >
                    {stopIdx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <img
                        src={getFlagUrl(team.code)}
                        alt=""
                        className="w-5 h-auto rounded-[2px] shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-sm font-semibold text-gray-100 truncate">
                        {team.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium shrink-0">
                        #{team.fifaRanking}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11px] text-gray-400">
                        {team.city}, {team.state}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        · {formatDistance(segDist)} mi{stopIdx === 0 ? ' from start' : ''}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* Return to start */}
            <div className="px-5 py-2.5 flex items-center gap-3 text-gray-500">
              <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border border-gray-600">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                </svg>
              </div>
              <span className="text-[11px]">
                Return to start · {formatDistance(routeResult.segmentDistances[routeResult.segmentDistances.length - 1])} mi
              </span>
            </div>
          </div>
        ) : (
          <div className="p-5">
            <p className="text-xs text-gray-500 leading-relaxed">
              Set a starting location to compute the optimal route through all 48 World Cup base camps.
            </p>
            <div className="mt-4 space-y-2">
              {teams
                .slice()
                .sort((a, b) => a.fifaRanking - b.fifaRanking)
                .map(team => (
                  <div
                    key={team.code}
                    className="flex items-center gap-2 py-1 px-2 rounded hover:bg-navy-800/40 transition-colors"
                    onMouseEnter={() => onHoverTeam(teams.indexOf(team))}
                    onMouseLeave={() => onHoverTeam(null)}
                  >
                    <span className="text-[10px] text-gray-500 w-5 text-right font-medium">
                      {team.fifaRanking}
                    </span>
                    <img
                      src={getFlagUrl(team.code)}
                      alt=""
                      className="w-4 h-auto rounded-[1px]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <span className="text-xs text-gray-300">{team.name}</span>
                    <span className="text-[10px] text-gray-600 ml-auto">
                      {team.city}, {team.state}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
