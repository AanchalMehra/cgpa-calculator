import SubjectRow from "./SubjectRow";

const getSGPABadgeColor = (sgpa) => {
  if (sgpa >= 8.5) return "bg-emerald-50 border-emerald-200 text-emerald-700";
  if (sgpa >= 7.0) return "bg-indigo-50 border-indigo-200 text-indigo-700";
  if (sgpa >= 5.0) return "bg-amber-50 border-amber-200 text-amber-700";
  return "bg-rose-50 border-rose-200 text-rose-700";
};

export default function SemesterCard({
  sem,
  semIndex,
  semestersLength,
  removeSemester,
  addSubject,
  semesterStats,
  handleChange,
  removeSubject,
}) {
  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-md p-5 md:p-6 shadow-sm transition duration-200 hover:border-slate-300">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-slate-800">
          Semester {semIndex + 1}
        </h2>

        {semestersLength > 1 && (
          <button
            onClick={() => removeSemester(semIndex)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg px-3 py-1.5 transition flex items-center gap-1.5 cursor-pointer"
          >
            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Semester
          </button>
        )}
      </div>

      {/* Subjects Header for Desktop */}
      {sem.subjects.length > 0 && (
        <div className="hidden md:grid grid-cols-12 gap-3 mb-2 px-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
          <div className="col-span-5">Subject Name</div>
          <div className="col-span-3">Credits</div>
          <div className="col-span-3">Grade</div>
          <div className="col-span-1 text-center">Action</div>
        </div>
      )}

      {sem.subjects.map((sub, subIndex) => (
        <SubjectRow
          key={subIndex}
          semIndex={semIndex}
          subIndex={subIndex}
          sub={sub}
          handleChange={handleChange}
          removeSubject={removeSubject}
          isOnlySubject={sem.subjects.length === 1}
        />
      ))}

      {/* Semester Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-5 gap-4 border-t border-slate-100 pt-4">
        <button
          onClick={() => addSubject(semIndex)}
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition text-xs font-semibold shadow hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          + Add Subject
        </button>

        <div className={`px-3 py-1.5 rounded-lg border ${getSGPABadgeColor(semesterStats.sgpa)} text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm`}>
          <span>SGPA:</span>
          <span>{semesterStats.sgpa.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
