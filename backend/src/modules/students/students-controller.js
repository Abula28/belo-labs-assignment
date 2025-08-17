const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
  deleteStudent,
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  //write your code
  const students = await getAllStudents(req.query);

  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  //write your code
  const message = await addNewStudent(req.body);
  res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  //write your code
  const userId = Number(req.params.id);
  if (!Number.isFinite(userId)) {
    return res.status(400).json({ message: "Invalid student id" });
  }

  const payload = { userId, ...req.body };
  const result = await updateStudent(payload);

  res.status(200).json(result);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  //write your code
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ message: "Invalid student id" });
  }

  const student = await getStudentDetail(id);
  res.status(200).json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  //write your code
  const userId = Number(req.params.id);
  if (!Number.isFinite(userId)) {
    return res.status(400).json({ message: "Invalid student id" });
  }

  const rawStatus = req.body?.status;
  if (typeof rawStatus === "undefined") {
    return res.status(400).json({ message: "Status is required" });
  }

  const reviewerId =
    (req.user && Number(req.user.id)) ||
    (typeof req.body?.reviewerId !== "undefined"
      ? Number(req.body.reviewerId)
      : undefined);

  if (!Number.isFinite(reviewerId)) {
    return res.status(400).json({ message: "Reviewer id is required" });
  }

  const status =
    typeof rawStatus === "boolean"
      ? rawStatus
      : rawStatus === 1 || rawStatus === "1";

  const result = await setStudentStatus({ userId, reviewerId, status });
  res.status(200).json(result);
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
  //write your code
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) {
    return res.status(400).json({ message: "Invalid student id" });
  }

  const result = await deleteStudent(id);
  res.status(200).json(result);
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
  handleDeleteStudent,
};
