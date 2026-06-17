export default function ResultDashboard({ semestersLength, cgpa, percentage }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 md:p-8 shadow-md">
      <h2 className="text-xs font-bold mb-4 tracking-wider text-indigo-100 uppercase">
        Cumulative Performance
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Semesters */}
        <div className="bg-white/10 rounded-xl p-4 border border-white/10">
          <p className="text-indigo-100 text-xs font-semibold mb-1">Total Semesters</p>
          <p className="text-2xl font-bold text-white">{semestersLength}</p>
        </div>

        {/* CGPA */}
        <div className="bg-white/10 rounded-xl p-4 border border-white/10">
          <p className="text-indigo-100 text-xs font-semibold mb-1">Overall CGPA</p>
          <div className="flex items-baseline gap-1.5">
            <p className="text-2xl font-bold text-white">{cgpa.toFixed(2)}</p>
            <span className="text-xs text-indigo-200">/ 10.00</span>
          </div>
        </div>

        {/* Percentage */}
        <div className="bg-white/10 rounded-xl p-4 border border-white/10">
          <p className="text-indigo-100 text-xs font-semibold mb-1">Percentage Equivalent</p>
          <p className="text-2xl font-bold text-white">{percentage.toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
}
