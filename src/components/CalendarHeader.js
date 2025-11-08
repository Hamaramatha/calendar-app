/*
  Header with Prev / Month Year / Next and a Today button similar to Google Calendar
  small, readable style.
*/
export default function CalendarHeader({ currentDate, onPrev, onNext, onToday }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
          title="Previous month"
        >
          ←
        </button>

        <button
          onClick={onNext}
          className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
          title="Next month"
        >
          →
        </button>

        <button
          onClick={onToday}
          className="ml-3 px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          title="Today"
        >
          Today
        </button>
      </div>

      <div className="text-lg font-medium">
        {currentDate.format("MMMM YYYY")}
      </div>

      {/* placeholder to balance layout */}
      <div style={{ width: 120 }} />
    </div>
  );
}
