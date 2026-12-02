import api from "./api";

// GET ALL STUDENTS
export const getStudents = async (limit = 100, skip = 0) => {
  const { data } = await api.get(
    `/users?limit=${limit}&skip=${skip}`
  );

  return data;
};

// GET SINGLE STUDENT
export const getStudentById = async (id) => {
  const { data } = await api.get(`/users/${id}`);

  return data;
};

// ADD STUDENT
export const addStudent = async (student) => {
  const { data } = await api.post("/users/add", student);

  return data;
};

// UPDATE STUDENT
export const updateStudent = async (id, student) => {
  const { data } = await api.put(`/users/${id}`, student);

  return data;
};

// DELETE STUDENT
export const deleteStudent = async (id) => {
  const { data } = await api.delete(`/users/${id}`);

  return data;
};

// SEARCH STUDENT
export const searchStudents = async (query) => {
  const { data } = await api.get(
    `/users/search?q=${encodeURIComponent(query)}`
  );

  return data;
};