import { Link } from "react-router-dom";

import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

export default function StudentTable({ students, onDelete }) {

  return (

    <div className="overflow-x-auto">

      <table className="w-full min-w-[750px] text-left">

        <thead className="bg-[#faf7f3] text-xs text-[#8b817a]">

          <tr>
            <th className="p-4">Profile</th>
            <th className="p-4">Student Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Phone</th>
            <th className="p-4">Age</th>
            <th className="p-4">Gender</th>
            <th className="p-4">Actions</th>
          </tr>

        </thead>

        <tbody className="divide-y divide-[#f1ebe5]">

          {students.map((student) => (

            <tr
              key={student.id}
              className="transition hover:bg-[#fdfbf9]"
            >

              <td className="p-4">
                <img
                  src={student.image}
                  alt={student.firstName}
                  className="h-10 w-10 rounded-full object-cover"
                />
              </td>

              <td className="p-4 text-sm font-bold">
                {student.firstName} {student.lastName}
              </td>

              <td className="p-4 text-xs text-[#82766e]">
                {student.email}
              </td>

              <td className="p-4 text-xs">
                {student.phone}
              </td>

              <td className="p-4 text-sm">
                {student.age}
              </td>

              <td className="p-4">

                <span className="rounded-full bg-[#f2e8df] px-3 py-1 text-xs capitalize text-[#795548]">
                  {student.gender}
                </span>

              </td>

              <td className="p-4">

                <div className="flex gap-2">

                  <Link
                    to={`/students/${student.id}`}
                    className="rounded-lg bg-[#f2e8df] p-2 text-[#795548]"
                  >
                    <Eye size={15} />
                  </Link>

                  <Link
                    to={`/students/${student.id}/edit`}
                    className="rounded-lg bg-[#f3eee3] p-2 text-[#987544]"
                  >
                    <Pencil size={15} />
                  </Link>

                  <button
                    onClick={() => onDelete(student)}
                    className="rounded-lg bg-[#f8e9e6] p-2 text-[#b45e50]"
                  >
                    <Trash2 size={15} />
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}