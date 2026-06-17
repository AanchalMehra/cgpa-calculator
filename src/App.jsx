import { useState } from "react";
import Header from "./components/Header";
import GradeGuide from "./components/GradeGuide";
import SemesterCard from "./components/SemesterCard";
import ResultDashboard from "./components/ResultDashboard";

const gradePoints = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  P: 4,
  F: 0,
  AB: 0,
};

export default function App() {
  const [semesters, setSemesters] = useState([
    {
      subjects: [{ name: "", credit: "", grade: "O" }],
    },
  ]);

  const addSemester = () => {
    setSemesters([
      ...semesters,
      {
        subjects: [{ name: "", credit: "", grade: "O" }],
      },
    ]);
  };

  const removeSemester = (semIndex) => {
    if (semesters.length === 1) return;
    setSemesters(semesters.filter((_, i) => i !== semIndex));
  };

  const addSubject = (semIndex) => {
    const updated = [...semesters];
    updated[semIndex].subjects.push({
      name: "",
      credit: "",
      grade: "O",
    });
    setSemesters(updated);
  };

  const removeSubject = (semIndex, subIndex) => {
    const updated = [...semesters];
    if (updated[semIndex].subjects.length === 1) return;
    updated[semIndex].subjects.splice(subIndex, 1);
    setSemesters(updated);
  };

  const handleChange = (semIndex, subIndex, field, value) => {
    const updated = [...semesters];

    if (field === "credit") {
      if (value === "") {
        updated[semIndex].subjects[subIndex][field] = "";
      } else {
        const num = Number(value);
        updated[semIndex].subjects[subIndex][field] = num < 0 ? 0 : num;
      }
    } else {
      updated[semIndex].subjects[subIndex][field] = value;
    }

    setSemesters(updated);
  };

  const calculateSemesterStats = (subjects) => {
    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach((sub) => {
      const credit = Math.max(0, Number(sub.credit) || 0);
      totalPoints += credit * gradePoints[sub.grade];
      totalCredits += credit;
    });

    const sgpa = totalCredits ? totalPoints / totalCredits : 0;

    return { sgpa, totalCredits, totalPoints };
  };

  const semesterStats = semesters.map((sem) =>
    calculateSemesterStats(sem.subjects)
  );

  const totalCredits = semesterStats.reduce(
    (sum, sem) => sum + sem.totalCredits,
    0
  );

  const totalPoints = semesterStats.reduce(
    (sum, sem) => sum + sem.totalPoints,
    0
  );

  const cgpa = totalCredits ? totalPoints / totalCredits : 0;
  const percentage = cgpa * 9.5;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-100 text-slate-800 p-4 md:p-8 relative font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-6xl mx-auto">
        <Header />

        {/* Hero Title Section */}
        <div className="text-center mt-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-2">
            {import.meta.env.VITE_APP_NAME || 'CGPA Calculator'}
          </h1>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Calculate semester-wise SGPA and overall CGPA using university grading standards
          </p>
        </div>

        <GradeGuide />

        {/* Semesters List */}
        {semesters.map((sem, semIndex) => (
          <SemesterCard
            key={semIndex}
            sem={sem}
            semIndex={semIndex}
            semestersLength={semesters.length}
            removeSemester={removeSemester}
            addSubject={addSubject}
            semesterStats={semesterStats[semIndex]}
            handleChange={handleChange}
            removeSubject={removeSubject}
          />
        ))}

        {/* Add Semester Button */}
        {semesters.length > 0 && (
          <div className="flex justify-center mb-8">
            <button
              onClick={addSemester}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-lg text-xs transition duration-200 cursor-pointer shadow hover:scale-[1.02] active:scale-[0.98]"
            >
              + Add Semester
            </button>
          </div>
        )}

        {/* Final Result Dashboard */}
        {semesters.length > 0 && (
          <ResultDashboard
            semestersLength={semesters.length}
            cgpa={cgpa}
            percentage={percentage}
          />
        )}
      </div>
    </div>
  );
}