export default function TimelineConnector({ active = false }) {
  return (
    <div
      className={`absolute left-5 top-10 h-full w-px ${
        active ? "bg-cyan-200" : "bg-slate-200"
      }`}
    />
  );
}
