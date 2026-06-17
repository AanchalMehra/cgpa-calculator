export default function Header() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-8 border-b border-slate-200 pb-6">
      <a
        href={import.meta.env.VITE_BUILT_FOR_URL || "https://digitalheroesco.com"}
        target="_blank"
        rel="noreferrer"
        className="inline-flex self-center sm:self-auto"
      >
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg transition duration-200 text-xs font-bold tracking-wide cursor-pointer uppercase shadow hover:scale-[1.02] active:scale-[0.98]">
          Built for Digital Heroes
        </button>
      </a>

      <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
        <p className="font-bold text-slate-800 text-sm">{import.meta.env.VITE_AUTHOR_NAME || 'Aanchal Mehra'}</p>
        <a
          href={`mailto:${import.meta.env.VITE_AUTHOR_EMAIL || 'aanchalmehra0515@gmail.com'}`}
          className="text-xs text-slate-500 hover:text-indigo-600 mt-0.5 transition hover:underline"
        >
          {import.meta.env.VITE_AUTHOR_EMAIL || 'aanchalmehra0515@gmail.com'}
        </a>
      </div>
    </div>
  );
}
