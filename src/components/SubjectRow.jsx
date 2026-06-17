export default function SubjectRow({
  semIndex,
  subIndex,
  sub,
  handleChange,
  removeSubject,
  isOnlySubject,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-4 items-center bg-slate-50/50 md:bg-transparent p-4 md:p-0 rounded-xl md:rounded-none border border-slate-200 md:border-transparent">
      {/* Subject Name Input */}
      <div className="md:col-span-5">
        <label className="block text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1 md:hidden">Subject Name</label>
        <input
          className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-800 text-sm placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
          placeholder="e.g. Mathematics"
          value={sub.name}
          onChange={(e) =>
            handleChange(semIndex, subIndex, "name", e.target.value)
          }
        />
      </div>

      {/* Credits Input & Grade Select */}
      <div className="grid grid-cols-2 gap-3 md:col-span-6">
        <div>
          <label className="block text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1 md:hidden">Credits</label>
          <input
            className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-800 text-sm placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition"
            type="number"
            min="1"
            placeholder="Credits"
            value={sub.credit}
            onChange={(e) =>
              handleChange(semIndex, subIndex, "credit", e.target.value)
            }
          />
        </div>

        <div>
          <label className="block text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1 md:hidden">Grade</label>
          <div className="relative">
            <select
              className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-slate-800 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition cursor-pointer appearance-none"
              value={sub.grade}
              onChange={(e) =>
                handleChange(semIndex, subIndex, "grade", e.target.value)
              }
            >
              <option value="O" className="bg-white">O (Outstanding - 10)</option>
              <option value="A+" className="bg-white">A+ (Excellent - 9)</option>
              <option value="A" className="bg-white">A (Very Good - 8)</option>
              <option value="B+" className="bg-white">B+ (Good - 7)</option>
              <option value="B" className="bg-white">B (Average - 6)</option>
              <option value="C" className="bg-white">C (Below Average - 5)</option>
              <option value="P" className="bg-white">P (Pass - 4)</option>
              <option value="F" className="bg-white">F (Fail - 0)</option>
              <option value="AB" className="bg-white">AB (Absent - 0)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Remove Subject Button */}
      <div className="md:col-span-1 flex md:justify-center mt-2 md:mt-0">
        {!isOnlySubject ? (
          <button
            onClick={() => removeSubject(semIndex, subIndex)}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-700 rounded-lg p-2.5 transition flex justify-center items-center cursor-pointer"
            title="Remove Subject"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="md:hidden font-semibold text-xs ml-2">Remove Subject</span>
          </button>
        ) : (
          <div className="hidden md:block w-10 h-10"></div>
        )}
      </div>
    </div>
  );
}
