import studentsData from "../data/students.js";
import { getNextId } from "../utils/idGenerator.js";

export const getAllStudents = (req, res) => {
  res.json(studentsData);
};

export const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = studentsData.find((s) => s.id === id);
  if (student) {
    res.json(student);
  } else {
    res.status(404).send("Mahasiswa tidak ditemukan");
  }
};

export const createStudent = (req, res) => {
  const { nim, nama, jurusan } = req.body;
  if (!nim || !nama || !jurusan) {
    return res.status(400).send("NIM, nama, dan jurusan wajib diisi");
  }

  const isNimExist = studentsData.some((s) => s.nim === nim);
  if (isNimExist) {
    return res.status(400).send("NIM sudah terdaftar");
  }

  const newStudent = {
    id: getNextId(studentsData),
    nim,
    nama,
    jurusan,
  };
  studentsData.push(newStudent);
  res.status(201).json(newStudent);
};

export const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { nim, nama, jurusan } = req.body;
  const index = studentsData.findIndex((s) => s.id === id);

  if (index !== -1) {
    const isNimExist = studentsData.some((s) => s.nim === nim && s.id !== id);
    if (isNimExist) {
      return res.status(400).send("NIM sudah digunakan oleh mahasiswa lain");
    }

    studentsData[index] = { ...studentsData[index], nim, nama, jurusan };
    res.json(studentsData[index]);
  } else {
    res.status(404).send("Mahasiswa tidak ditemukan");
  }
};

export const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = studentsData.findIndex((s) => s.id === id);
  if (index !== -1) {
    const deleted = studentsData.splice(index, 1);
    res.json({ message: "Mahasiswa berhasil dihapus", deleted: deleted[0] });
  } else {
    res.status(404).send("Mahasiswa tidak ditemukan");
  }
};
