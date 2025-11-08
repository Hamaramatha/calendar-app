/*
  Small modal that shows event details.
  Pretty plain, intentionally not overdesigned.
*/
export default function EventModal({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-lg w-80 p-4 relative">
        <button
          onClick={onClose}
          className="absolute right-2 top-2 text-gray-600 hover:text-red-500"
          title="Close"
        >
          ✕
        </button>
        <h3 className="font-semibold text-lg mb-2">{event.title}</h3>
        <div className="text-sm text-gray-600 mb-1">
          <strong>Date:</strong> {event.date}
        </div>
        <div className="text-sm text-gray-600 mb-1">
          <strong>Time:</strong> {event.time}
        </div>
        <div className="text-sm text-gray-600">
          <strong>Duration:</strong> {event.duration}
        </div>
      </div>
    </div>
  );
}
