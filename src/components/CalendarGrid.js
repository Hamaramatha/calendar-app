import { useState } from "react";
import dayjs from "dayjs";
import EventModal from "./EventModal";

/*
  Grid that shows month days + events.
  - color-coded events (by index)
  - small conflict indicator when multiple events share same time
  - show "+n more" when too many events to display
*/
export default function CalendarGrid({ currentDate, events }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const firstOfMonth = currentDate.startOf("month");
  const startWeekday = firstOfMonth.day(); // 0..6 (Sun..Sat)
  const daysCount = currentDate.daysInMonth();
  const today = dayjs();

  // build date objects for grid (null for leading blanks)
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysCount; d++) cells.push(dayjs(firstOfMonth).date(d));

  // helper: get events for a specific date (and sort by time)
  function getFor(date) {
    return events
      .filter((ev) => dayjs(ev.date).isSame(date, "day"))
      .sort((a, b) => {
        // sort by time (HH:mm strings)
        return a.time.localeCompare(b.time);
      });
  }

  // simple colors for variety
  const colorChips = ["bg-blue-500", "bg-green-500", "bg-pink-500", "bg-indigo-500", "bg-yellow-500/90", "bg-purple-500"];

  return (
    <>
      <div className="grid grid-cols-7 gap-3 text-sm">
        {/* weekday headers */}
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
          <div key={w} className="text-center font-medium text-gray-700">
            {w}
          </div>
        ))}

        {/* day cells */}
        {cells.map((dt, idx) => {
          if (!dt) return <div key={`empty-${idx}`} />;

          const dayEvents = getFor(dt);
          const isToday = dt.isSame(today, "day");

          // detect conflicts: same time groups
          const timeGroups = {};
          dayEvents.forEach((e) => {
            timeGroups[e.time] = (timeGroups[e.time] || 0) + 1;
          });

          return (
            <div
              key={dt.toString()}
              className={`relative rounded-xl border p-2 h-32 overflow-hidden text-left ${
                isToday ? "bg-blue-50 border-blue-400 shadow-sm" : "bg-white/60 hover:bg-white/90"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="font-semibold text-gray-800 text-sm">{dt.date()}</div>
                {/* small dot if any event exists */}
                {dayEvents.length > 0 && (
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                )}
              </div>

              {/* events list (show up to 3, rest -> +n more) */}
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((ev, i) => {
                  const color = colorChips[i % colorChips.length];
                  const conflict = timeGroups[ev.time] > 1;
                  return (
                    <div
                      key={ev.id}
                      onClick={() => setSelectedEvent(ev)}
                      title={`${ev.title} — ${ev.time}`}
                      className={`flex items-center gap-2 justify-between text-xs text-white rounded px-1 py-0.5 cursor-pointer truncate ${color}`}
                    >
                      <div className="truncate">{ev.title}</div>
                      {conflict ? (
                        <div className="text-[10px] px-1 rounded bg-red-600/80">!</div>
                      ) : (
                        <div className="text-[10px] opacity-80">{ev.time}</div>
                      )}
                    </div>
                  );
                })}

                {dayEvents.length === 0 && (
                  <div className="text-[11px] text-gray-400 italic mt-2">No events</div>
                )}

                {dayEvents.length > 3 && (
                  <div
                    onClick={() => {
                      // open modal for first hidden event for simplicity
                      setSelectedEvent(dayEvents[3]);
                    }}
                    className="text-[12px] text-gray-600 mt-1 cursor-pointer"
                  >
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </>
  );
}
