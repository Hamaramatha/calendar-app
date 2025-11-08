import { useState } from "react";
import dayjs from "dayjs";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import events from "../data/events.json";

/*
  Top-level calendar wrapper.
  navigation limited to 2025..2026 (inclusive).
*/
export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(dayjs());

  // prevent leaving 2025-2026 range
  function goPrev() {
    const next = currentDate.subtract(1, "month");
    const y = next.year();
    if (y >= 2025 && y <= 2026) setCurrentDate(next);
  }
  function goNext() {
    const next = currentDate.add(1, "month");
    const y = next.year();
    if (y >= 2025 && y <= 2026) setCurrentDate(next);
  }

  function goToday() {
    // set to today's month if today is 2025 or 2026, else set to Jan 2025
    const t = dayjs();
    if (t.year() >= 2025 && t.year() <= 2026) setCurrentDate(t);
    else setCurrentDate(dayjs("2025-01-01"));
  }

  return (
    <div className="backdrop-blur-md bg-white/70 rounded-2xl shadow-xl border border-white/30 w-full max-w-6xl p-6">
      <CalendarHeader
        currentDate={currentDate}
        onPrev={goPrev}
        onNext={goNext}
        onToday={goToday}
      />
      <CalendarGrid currentDate={currentDate} events={events} />
    </div>
  );
}
