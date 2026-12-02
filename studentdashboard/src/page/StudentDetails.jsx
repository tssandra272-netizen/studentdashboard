import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Pencil,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Building2,
  GraduationCap,
  Droplets,
} from "lucide-react";

import { getStudentById } from "../Service/studentService";

import { useStudents } from "../context/StudentContext";

import Loader from "../component/Loader";

export default function StudentDetails() {

  const { id } = useParams();

  const { students } = useStudents();

  const [student, setStudent] = useState(
    students.find((s) => s.id === Number(id)) || null
  );

  const [loading, setLoading] = useState(!student);

  const [error, setError] = useState("");

  useEffect(() => {

    if (!student) {

      getStudentById(id)
        .then(setStudent)
        .catch(() => setError("Unable to find this student."))
        .finally(() => setLoading(false));

    }

  }, [id]);

  if (loading) {
    return <Loader label="Loading student profile..." />;
  }

  if (!student) {
    return <p className="text-sm text-red-600">{error}</p>;
  }

  const address = student.address || {};

  const details = [

    [Mail, "Email", student.email],

    [Phone, "Phone", student.phone],

    [
      CalendarDays,
      "Date of Birth",
      student.birthDate || "Not provided",
    ],

    [
      GraduationCap,
      "University",
      student.university || "Not provided",
    ],

    [
      Building2,
      "Company",
      student.company?.name || "Not provided",
    ],

    [
      Droplets,
      "Blood Group",
      student.bloodGroup || "Not provided",
    ],

    [
      MapPin,
      "Address",
      [
        address.address,
        address.city,
        address.state,
        address.country,
      ].filter(Boolean).join(", ") || "Not provided",
    ],

  ];

  return (

    <div className="space-y-5">

      <Link
        to="/students"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#795548] hover:underline"
      >
        <ArrowLeft size={16} />
        Back to Students
      </Link>

      <section className="card overflow-hidden">

        {/* COVER */}

        <div className="h-32 bg-gradient-to-r from-[#604238] via-[#987765] to-[#d6bba5]" />

        <div className="px-5 pb-7 sm:px-8">

          <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">

            <img
              src={student.image}
              alt={student.firstName}
              className="h-28 w-28 rounded-3xl border-4 border-white object-cover shadow-lg"
            />

            <Link
              to={`/students/${id}/edit`}
              className="btn-primary"
            >
              <Pencil size={15} />
              Edit Profile
            </Link>

          </div>

          <div className="mt-4">

            <h2 className="font-display text-3xl font-bold">
              {student.firstName} {student.lastName}
            </h2>

            <p className="mt-1 text-sm capitalize text-[#8b817a]">
              {student.gender} · {student.age} years old
            </p>

          </div>

          {/* DETAILS */}

          <div className="mt-7 grid gap-4 sm:grid-cols-2">

            {details.map(([Icon, label, value]) => (

              <div
                key={label}
                className="flex gap-3 rounded-xl bg-[#faf7f3] p-4"
              >

                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#eee2d8] text-[#795548]">
                  <Icon size={17} />
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9b9088]">
                    {label}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold">
                    {value}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </div>
  );
}