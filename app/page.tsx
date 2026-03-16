import ChatWidget from "./components/ChatWidget";
import LeadBoard from "./components/LeadBoard";
import EmailDrafter from "./components/EmailDrafter";
import BookingCalendar from "./components/BookingCalendar";

const metrics = [
  { label: "Leads this week", value: "24" },
  { label: "Capture rate", value: "71%" },
  { label: "Booked today", value: "8" },
  { label: "Est. pipeline", value: "$1,840" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-medium text-gray-900">Serenity Wellness Studio</h1>
          <p className="text-sm text-gray-400 mt-1">AI-powered lead generation demo</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {metrics.map(m => (
            <div key={m.label} className="bg-white rounded-2xl border border-gray-100 p-4">
              <p className="text-2xl font-medium text-gray-900">{m.value}</p>
              <p className="text-xs text-gray-400 mt-1">{m.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChatWidget />
          <LeadBoard />
          <EmailDrafter />
          <BookingCalendar />
        </div>
      </div>
    </main>
  );
}