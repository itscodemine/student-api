import express from "express";
import studentsRouter from "./routes/students.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Mahasiswa berjalan");
});

app.use("/students", studentsRouter);

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
