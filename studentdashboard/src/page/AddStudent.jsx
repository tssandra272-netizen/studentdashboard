import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";

import StudentForm from "../component/StudentForm";
import { useStudents } from "../context/StudentContext";

export default function AddStudent() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const { createStudent } = useStudents();

  const navigate = useNavigate();

  // Add student
  const handleSubmit = async (data) => {
    try {
      setBusy(true);
      setError("");

      await createStudent(data);

      navigate("/students");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to add student. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl">

      {/* Back Button */}
      <button
        onClick={() => navigate("/students")}
        className="mb-5 flex items-center gap-2 text-sm font-medium text-[#795548] hover:text-[#3B2923]"
      >
        <ArrowLeft size={18} />
        Back to Students
      </button>

      {/* Error Message */}
      {error && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Add Student Form */}
      <StudentForm
        onSubmit={handleSubmit}
        submitText="Add Student"
        busy={busy}
      />

    </div>
  );
}