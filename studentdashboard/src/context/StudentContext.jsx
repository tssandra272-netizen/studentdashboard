import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getStudents,
  addStudent as addStudentAPI,
  updateStudent as updateStudentAPI,
  deleteStudent as deleteStudentAPI,
} from "../Service/studentService";

const StudentContext = createContext(null);

export function StudentProvider({ children }) {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH STUDENTS
  const refreshStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getStudents(100, 0);

      setStudents(result.users || []);

    } catch (err) {
      setError("Unable to load students.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshStudents();
  }, []);

  // ADD STUDENT
  const createStudent = async (data) => {

    const created = await addStudentAPI(data);

    setStudents((current) => [
      {
        ...data,
        ...created,
        id: created.id || Date.now(),
      },
      ...current,
    ]);

    return created;
  };

  // UPDATE STUDENT
  const editStudent = async (id, data) => {

    const updated = await updateStudentAPI(id, data);

    setStudents((current) =>
      current.map((student) =>
        student.id === Number(id)
          ? {
              ...student,
              ...data,
              ...updated,
              id: Number(id),
            }
          : student
      )
    );

    return updated;
  };

  // DELETE STUDENT
  const removeStudent = async (id) => {

    await deleteStudentAPI(id);

    setStudents((current) =>
      current.filter(
        (student) => student.id !== Number(id)
      )
    );
  };

  const value = useMemo(() => ({
    students,
    loading,
    error,
    refreshStudents,
    createStudent,
    editStudent,
    removeStudent,
  }), [students, loading, error]);

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export const useStudents = () => {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudents must be used inside StudentProvider"
    );
  }

  return context;
};
