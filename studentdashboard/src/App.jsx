import { BrowserRouter, Routes, Route } from "react-router-dom";

import { StudentProvider } from "./context/StudentContext";

import DashboardLayout from "./layouts/DashboardLayout";

import Students from "./page/Students";
import AddStudent from "./page/AddStudent";
import EditStudent from "./page/EditStudent";
import StudentDetails from "./page/StudentDetails";
import Weather from "./page/Weather";
import Settings from "./page/Settings";
import Dashboard from "./page/Dashboard";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/add" element={<AddStudent />} />
            <Route path="/students/:id/edit" element={<EditStudent />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;