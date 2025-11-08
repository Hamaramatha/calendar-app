import Calendar from "./components/Calendar";

/*
  Simple app shell. gradient + center.
  Nothing fancy here, just a container for the calendar component.
*/
export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background:
          "linear-gradient(135deg, rgba(161,196,253,0.9) 0%, rgba(194,233,251,0.9) 100%)",
      }}
    >
      <Calendar />
    </div>
  );
}
