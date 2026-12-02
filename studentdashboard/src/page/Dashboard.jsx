import { Link } from "react-router-dom";

import {
  Users,
  UserRound,
  UserRoundCheck,
  UserRoundPlus,
  Plus,
  ArrowUpRight,
  CloudSun,
  Eye,
  GraduationCap,
} from "lucide-react";

import { useStudents } from "../context/StudentContext";
import Loader from "../component/Loader";

// STAT CARD COMPONENT
function StatCard({ title, value, icon: Icon, tone, note }) {
  const colors = {
    brown: "bg-[#F2E8DF] text-[#795548]",
    rose: "bg-[#F7E8E5] text-[#AD655B]",
    green: "bg-[#E8EFE7] text-[#5D8060]",
    sand: "bg-[#F3EEE3] text-[#A17D45]",
  };

  return (
    <div className="rounded-2xl border border-[#EEE5DC] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-sm font-medium text-[#95877E]">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#3B2923]">
            {value}
          </h2>
        </div>

        <div
          className={`grid h-12 w-12 place-items-center rounded-xl ${colors[tone]}`}
        >
          <Icon size={23} />
        </div>

      </div>

      <p className="mt-3 text-xs text-[#A69A91]">
        {note}
      </p>

    </div>
  );
}

// DASHBOARD PAGE
export default function Dashboard() {

  const { students, loading, error, refreshStudents } = useStudents();

  if (loading) {
    return <Loader label="Loading dashboard..." />;
  }

  const totalStudents = students.length;

  const maleStudents = students.filter(
    (student) => student.gender === "male"
  ).length;

  const femaleStudents = students.filter(
    (student) => student.gender === "female"
  ).length;

  const recentStudents = students.slice(0, 5);

  return (

    <div className="space-y-7">

      {/* WELCOME SECTION */}

      <section className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="text-sm font-medium text-[#A17D45]">
            Welcome back, Admin!
          </p>

          <h2 className="mt-1 text-2xl font-bold text-[#3B2923] sm:text-3xl">
            Dashboard Overview
          </h2>

          <p className="mt-2 text-sm text-[#95877E]">
            Here's what's happening with your students today.
          </p>
        </div>

        <Link
          to="/students/add"
          className="inline-flex items-center gap-2 rounded-xl bg-[#795548] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#604238]"
        >
          <Plus size={18} />
          Add Student
        </Link>

      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}

          <button
            onClick={refreshStudents}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* STATISTICS */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Students"
          value={totalStudents}
          icon={Users}
          tone="brown"
          note="Students in your directory"
        />

        <StatCard
          title="Male Students"
          value={maleStudents}
          icon={UserRound}
          tone="green"
          note="Male student records"
        />

        <StatCard
          title="Female Students"
          value={femaleStudents}
          icon={UserRoundCheck}
          tone="rose"
          note="Female student records"
        />

        <StatCard
          title="Student Records"
          value={totalStudents}
          icon={UserRoundPlus}
          tone="sand"
          note="Total available records"
        />

      </section>

      {/* RECENT STUDENTS + WEATHER */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* RECENT STUDENTS */}

        <div className="overflow-hidden rounded-2xl border border-[#EEE5DC] bg-white shadow-sm xl:col-span-2">

          <div className="flex items-center justify-between border-b border-[#F0E9E2] p-5">

            <div>
              <h3 className="text-lg font-bold text-[#3B2923]">
                Recent Students
              </h3>

              <p className="mt-1 text-xs text-[#95877E]">
                Recently listed student profiles
              </p>
            </div>

            <Link
              to="/students"
              className="flex items-center gap-1 text-sm font-semibold text-[#795548] hover:text-[#A17D45]"
            >
              View All
              <ArrowUpRight size={16} />
            </Link>

          </div>

          {recentStudents.length > 0 ? (

            <div className="divide-y divide-[#F3EDE7]">

              {recentStudents.map((student) => (

                <div
                  key={student.id}
                  className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-[#FCFAF8]"
                >

                  <div className="flex min-w-0 items-center gap-3">

                    <img
                      src={student.image}
                      alt={student.firstName}
                      className="h-11 w-11 shrink-0 rounded-full border border-[#EEE5DC] bg-[#F5EEE8] object-cover"
                    />

                    <div className="min-w-0">

                      <h4 className="truncate text-sm font-semibold text-[#3B2923]">
                        {student.firstName} {student.lastName}
                      </h4>

                      <p className="truncate text-xs text-[#95877E]">
                        {student.email}
                      </p>

                    </div>

                  </div>

                  <Link
                    to={`/students/${student.id}`}
                    className="flex shrink-0 items-center gap-1 rounded-lg bg-[#F2E8DF] px-3 py-2 text-xs font-semibold text-[#795548] transition hover:bg-[#E8D8CA]"
                  >
                    <Eye size={14} />
                    View
                  </Link>

                </div>

              ))}

            </div>

          ) : (

            <div className="p-10 text-center">

              <Users
                size={35}
                className="mx-auto text-[#C9B5A6]"
              />

              <p className="mt-3 text-sm font-semibold text-[#604238]">
                No students available
              </p>

              <p className="mt-1 text-xs text-[#95877E]">
                Add your first student to get started.
              </p>

            </div>

          )}

        </div>

        {/* WEATHER CARD */}

        <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-[#3B2923] p-6 text-white shadow-sm">

          <div>

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold text-[#E5D5C8]">
                  Weather Overview
                </p>

                <p className="mt-1 text-xs text-[#C9B5A6]">
                  Check your local weather
                </p>
              </div>

              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">
                <CloudSun size={27} className="text-[#E8C58B]" />
              </div>

            </div>

            <div className="mt-8">

              <h3 className="text-2xl font-bold">
                Stay Updated!
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#D6C5B8]">
                Check current temperature, humidity, wind speed and weather conditions.
              </p>

            </div>

          </div>

          <Link
            to="/weather"
            className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[#D9C2AE] px-4 py-3 text-sm font-bold text-[#3B2923] transition hover:bg-[#EAD8C8]"
          >
            Explore Weather
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>

      {/* BOTTOM MESSAGE */}

      <div className="flex items-center gap-3 rounded-2xl border border-[#EEE5DC] bg-[#F5EEE8] p-5">

        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#795548]">
          <GraduationCap size={24} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#604238]">
            Every Student Matters!
          </h3>

          <p className="mt-1 text-xs text-[#95877E]">
            Keep your student records organized and updated with StudentHub.
          </p>
        </div>

      </div>

    </div>
  );
}