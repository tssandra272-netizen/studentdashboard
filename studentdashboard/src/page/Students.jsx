import { useMemo, useState, useEffect } from "react";

import {
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

import { useStudents } from "../context/StudentContext";

import StudentTable from "../component/StudentTable";
import DeleteModal from "../component/DeleteModal";
import Loader from "../component/Loader";

export default function Students() {

  const {
    students,
    loading,
    error,
    removeStudent,
    refreshStudents,
  } = useStudents();

  const [params] = useSearchParams();

  const [query, setQuery] = useState(
    params.get("search") || ""
  );

  const [gender, setGender] = useState("all");

  const [page, setPage] = useState(1);

  const [perPage, setPerPage] = useState(10);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);

  const [deleting, setDeleting] = useState(false);

  const [notice, setNotice] = useState("");

  // SEARCH AND FILTER

  const filteredStudents = useMemo(() => {

    return students.filter((student) => {

      const fullName =
        `${student.firstName} ${student.lastName} ${student.email}`.toLowerCase();

      const matchesSearch = fullName.includes(
        query.toLowerCase()
      );

      const matchesGender =
        gender === "all" || student.gender === gender;

      return matchesSearch && matchesGender;

    });

  }, [students, query, gender]);

  // PAGINATION

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / perPage)
  );

  useEffect(() => {
    setPage(1);
  }, [query, gender, perPage]);

  const startIndex = (page - 1) * perPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + perPage
  );

  // DELETE

  const handleDelete = (student) => {
    setSelectedStudent(student);
    setModalOpen(true);
  };

  const confirmDelete = async () => {

    try {

      setDeleting(true);

      await removeStudent(selectedStudent.id);

      setNotice("Student deleted successfully.");

      setModalOpen(false);

      setSelectedStudent(null);

      setTimeout(() => setNotice(""), 2500);

    } catch (error) {

      setNotice("Unable to delete student.");

    } finally {

      setDeleting(false);

    }
  };

  if (loading) {
    return <Loader label="Loading students..." />;
  }

  return (

    <div className="space-y-5">

      {/* PAGE HEADER */}

      <div className="flex flex-wrap items-end justify-between gap-3">

        <div>
          <h2 className="page-title">
            Student Directory
          </h2>

          <p className="muted mt-1">
            Manage all your student records.
          </p>
        </div>

        <Link
          to="/students/add"
          className="btn-primary"
        >
          <Plus size={17} />
          Add Student
        </Link>

      </div>

      {notice && (
        <div className="rounded-xl bg-[#eaf1e8] p-3 text-sm text-[#4c704d]">
          {notice}
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            onClick={refreshStudents}
            className="ml-2 underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* TABLE CARD */}

      <section className="card overflow-hidden">

        {/* SEARCH FILTER */}

        <div className="flex flex-col gap-3 border-b border-[#f0e9e2] p-4 md:flex-row">

          <div className="relative flex-1">

            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8b80]"
            />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or email..."
              className="input pl-10"
            />

          </div>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="input md:w-40"
          >
            <option value="all">All Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="input md:w-36"
          >
            <option value="5">5 per page</option>
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
          </select>

          <button
            onClick={refreshStudents}
            className="btn-light"
          >
            <RefreshCw size={15} />
            Refresh
          </button>

        </div>

        {/* STUDENT TABLE */}

        <StudentTable
          students={currentStudents}
          onDelete={handleDelete}
        />

        {/* EMPTY STATE */}

        {currentStudents.length === 0 && (
          <div className="p-12 text-center">

            <h3 className="font-bold">
              No Students Found
            </h3>

            <p className="mt-1 text-sm text-[#8b817a]">
              Try another search or filter.
            </p>

          </div>
        )}

        {/* PAGINATION */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f0e9e2] px-4 py-4">

          <p className="text-xs text-[#8b817a]">
            Showing {filteredStudents.length ? startIndex + 1 : 0}
            {" – "}
            {Math.min(startIndex + perPage, filteredStudents.length)}
            {" of "}
            {filteredStudents.length} students
          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="btn-light !px-3 !py-2 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs font-bold text-[#604238]">
              Page {page} / {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="btn-light !px-3 !py-2 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>

          </div>

        </div>

      </section>

      {/* DELETE MODAL */}

      <DeleteModal
        open={modalOpen}
        student={selectedStudent}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmDelete}
        loading={deleting}
      />

    </div>
  );
}
