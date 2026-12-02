import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";

import { getStudentById } from "../Service/studentService";
import { useStudents } from "../context/StudentContext";
import StudentForm from "../component/StudentForm";
import Loader from "../component/Loader";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { students, editStudent } = useStudents();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Get student details
  useEffect(() => {
    let active = true;

    const fetchStudent = async () => {
      setLoading(true);
      setError("");

      try {
        const existingStudent = students.find(
          (s) => s.id === Number(id)
        );

        if (existingStudent) {
          if (active) {
            setStudent(existingStudent);
          }
        } else {
          const data = await getStudentById(id);

          if (active) {
            setStudent(data);
          }
        }
      } catch (err) {
        if (active) {
          setError("Unable to load student details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStudent();

    return () => {
      active = false;
    };
  }, [id, students]);

  // Update student
  const handleSubmit = async (data) => {
    try {
      setBusy(true);
      setError("");

      await editStudent(id, data);

      navigate("/students");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update student. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  // Loading
  if (loading) {
    return <Loader label="Loading student details..." />;
  }

  // Student not found
  if (!student) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <AlertCircle
          size={35}
          className="mx-auto mb-3 text-red-500"
        />

        <h2 className="font-bold text-[#3B2923]">
          Student Not Found
        </h2>

        <p className="mt-2 text-sm text-[#9B8B80]">
          The requested student details could not be loaded.
        </p>

        <Link
          to="/students"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#795548] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5D4037]"
        >
          <ArrowLeft size={17} />
          Back to Students
        </Link>
      </div>
    );
  }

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

      {/* Edit Student Form */}
      <StudentForm
        initialData={student}
        onSubmit={handleSubmit}
        submitText="Update Student"
        busy={busy}
      />

    </div>
  );
}