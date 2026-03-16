
"use client";
import { useState } from "react";

const leads = [
  { name: "Jordan Mitchell", interest: "Deep tissue massage, asked about pricing", score: 92, status: "Hot", lastSeen: "4 minutes ago" },
  { name: "Sofia Reyes", interest: "Facial services, browsing treatments", score: 74, status: "Warm", lastSeen: "22 minutes ago" },
  { name: "Tyler Knox", interest: "General questions about the studio", score: 41, status: "Cool", lastSeen: "1 hour ago" },
];

export default function EmailDrafter() {
  const [selected, setSelected] = useState(0);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    setLoading(true);
    setGenerated(false);
    const res = await fetch("/api/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lead: leads[selected] }),
    });
    const data = await res.json();
    setEmail(data.email);
    setLoading(false);
    setGenerated(true);
  };

  const lines = email.split("\n");
  const subjectLine = lines.find(l => l.startsWith("Subject:")) || "";
  const body = lines.filter(l => !l.startsWith("Subject:")).join("\n").trim();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="text-base font-medium text-gray-900 mb-1">Auto email follow-up</h2>
      <p className="text-sm text-gray-400 mb-4">AI drafts a personalized follow-up for each lead. Review and send in one click.</p>
      <div className="mb-4">
        <label className="text-xs text-gray-500 mb-1 block">Select lead</label>
        <select
          value={selected}
          onChange={e => { setSelected(Number(e.target.value)); setGenerated(false); }}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 text-gray-900 bg-white"
        >
          {leads.map((l, i) => (
            <option key={i} value={i}>{l.name} — {l.status} ({l.score})</option>
          ))}
        </select>
      </div>
      {!generated && (
        <button
          onClick={generate}
          disabled={loading}
          className="w-full py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? "Generating with AI..." : "Generate email draft ✦"}
        </button>
      )}
      {generated && (
        <>
          <div className="bg-gray-50 rounded-xl p-4 text-sm leading-relaxed border-l-4 border-emerald-500 mb-3">
            {subjectLine && <p className="font-medium text-gray-900 mb-2">{subjectLine}</p>}
            <p className="text-gray-800 whitespace-pre-line">{body}</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700">Send email</button>
            <button onClick={generate} className="px-4 py-2 border border-gray-200 text-gray-700 text-sm rounded-lg hover:border-emerald-400">Regenerate</button>
          </div>
        </>
      )}
    </div>
  );
}