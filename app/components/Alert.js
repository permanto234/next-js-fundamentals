export default function Alert({ children }) {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 shadow-sm"
    >
      <div>
        <p className="font-semibold">Tailwind CSS on toiminnassa</p>
        <p className="mt-1 text-sm">{children}</p>
      </div>
    </div>
  );
}
