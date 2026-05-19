import { formatKg } from '../../utils/formatters.js';
import BadgePill from './BadgePill.jsx';

function nameFor(item) {
  if (item.displayName) return item.displayName;
  return `Green Citizen #${item.participantCode.slice(-4)}`;
}

export default function LeaderboardTable({ items, myCode }) {
  if (!items || items.length === 0) {
    return (
      <div className="card-glow p-10 text-center text-textMuted">
        No contributors yet. Be the first Green Contributor.
      </div>
    );
  }

  return (
    <div className="card-glow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sand/60 text-textMuted text-[11px] uppercase tracking-wider">
              <th className="text-left font-bold px-4 py-3 w-12">Rank</th>
              <th className="text-left font-bold px-4 py-3">Participant</th>
              <th className="text-left font-bold px-4 py-3 hidden sm:table-cell">District</th>
              <th className="text-left font-bold px-4 py-3 hidden md:table-cell">Category</th>
              <th className="text-right font-bold px-4 py-3">Saved</th>
              <th className="text-right font-bold px-4 py-3 hidden md:table-cell">Emission</th>
              <th className="text-right font-bold px-4 py-3 hidden lg:table-cell">Net</th>
              <th className="text-right font-bold px-4 py-3">Eco</th>
              <th className="text-left font-bold px-4 py-3 hidden sm:table-cell">Badge</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row) => {
              const isMe = myCode && row.participantCode === myCode;
              return (
                <tr
                  key={row.participantCode}
                  className={`border-t border-[rgba(6,64,43,0.06)] ${
                    isMe ? 'bg-sage/20 font-semibold' : 'hover:bg-sand/30'
                  }`}
                >
                  <td className="px-4 py-3 text-textMuted font-bold">#{row.rank}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-textDark">{nameFor(row)}</div>
                    {isMe && <div className="text-[11px] text-successGreen">That's you</div>}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-textDark">{row.district}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-textDark">{row.userCategory}</td>
                  <td className="px-4 py-3 text-right text-primary-deep font-bold">
                    {formatKg(row.totalCarbonSavedKg)} kg
                  </td>
                  <td className="px-4 py-3 text-right hidden md:table-cell text-textDark">
                    {formatKg(row.totalVehicleEmissionKg)} kg
                  </td>
                  <td className="px-4 py-3 text-right hidden lg:table-cell text-textDark">
                    {formatKg(row.netGreenImpactKg)} kg
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-textDark">
                    {row.ecoScore.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <BadgePill level={row.badgeLevel} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
