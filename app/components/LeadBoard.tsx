"use client";
const leads = [
  { initials: "JM", name: "Jordan Mitchell", sub: "Asked about deep tissue + prices • 4 mins ago", score: 92, status: "Hot", color: "bg-red-100 text-red-700" },
  { initials: "SR", name: "Sofia Reyes", sub: "Browsed facial services • 22 mins ago", score: 74, status: "Warm", color: "bg-amber-100 text-amber-700" },
  { initials: "TK", name: "Tyler Knox", sub: "Asked general questions • 1 hr ago", score: 41, status: "Cool", color: "bg-blue-100 text-blue-700" },
  { initials: "AL", name: "Aisha Lawson", sub: "Booked via chat • 2 hrs ago", score: 100, status: "Booked", color: "bg-emerald-100 text-emerald-700" },
];

export default function LeadBoard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="text-base font-medium text-gray-900 mb-1">Smart lead scoring</h2>
      <p className="text-sm text-gray-400 mb-4">AI ranks leads by booking likelihood so you follow up with the right people first.</p>
      <div className="flex flex-col divide-y divide-gray-50">
        {leads.map((l) => (
          <div key={l.name} className="flex items-center gap-3 py-3">
            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-medium flex-shrink-0">{l.initials}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{l.name}</p>
              <p className="text-xs text-gray-400 truncate">{l.sub}</p>
              <div className="mt-1 h-1.5 bg-gray-100 rounded-full"><div className="h-full bg-emerald-500 rounded-full" style={{width:`${l.score}%`}}/></div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-medium text-gray-700">{l.score}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${l.color}`}>{l.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}