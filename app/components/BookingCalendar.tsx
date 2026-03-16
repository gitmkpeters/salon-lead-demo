"use client";
import { useState } from "react";

const slots = ["9:00 am","10:00 am","11:00 am","12:00 pm","1:00 pm","2:00 pm","3:00 pm","4:00 pm"];
const taken = ["9:00 am","12:00 pm","2:00 pm"];

export default function BookingCalendar() {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="text-base font-medium text-gray-900 mb-1">Appointment booking</h2>
      <p className="text-sm text-gray-400 mb-4">Leads book directly from the chat. Slots sync with your calendar in real time.</p>
      <div className="flex gap-3 mb-4 flex-wrap">
        <div>
          <label className="text-xs text-gray-500 block mb-1">Service</label>
          <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 text-gray-900 bg-white">
            <option>Deep tissue massage (60 min)</option>
            <option>Relaxation facial (45 min)</option>
            <option>Hot stone massage (75 min)</option>
            <option>Manicure + pedicure</option>
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Date</label>
          <select className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 text-gray-900 bg-white">
            <option>Mon, Mar 17</option>
            <option>Tue, Mar 18</option>
            <option>Wed, Mar 19</option>
          </select>
        </div>
      </div>
      <label className="text-xs text-gray-500 block mb-2">Available times</label>
      <div className="grid grid-cols-4 gap-2 mb-4">
        {slots.map(slot => {
          const isTaken = taken.includes(slot);
          const isSelected = selected === slot;
          return (
            <button
              key={slot}
              disabled={isTaken}
              onClick={() => { setSelected(slot); setConfirmed(false); }}
              className={`py-2 text-xs rounded-lg border transition-all ${
                isTaken
                  ? "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed"
                  : isSelected
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-gray-200 text-gray-700 hover:border-emerald-400 hover:text-emerald-600"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>
      {confirmed && (
        <div className="bg-emerald-50 text-emerald-700 rounded-xl px-4 py-3 text-sm mb-3">
          Appointment confirmed for {selected}! A reminder will be sent 24 hrs before.
        </div>
      )}
      <button
        onClick={() => selected && setConfirmed(true)}
        disabled={!selected}
        className="px-5 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 disabled:opacity-40"
      >
        Confirm booking
      </button>
    </div>
  );
}