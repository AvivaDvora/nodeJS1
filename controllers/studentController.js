// controllers/studentController.js
// תפקיד: תרגום בין HTTP ללוגיקה עסקית של סטודנטים
// כל פונקציה ממתינה ל-Promise מה-service עם await, ומחזירה ללקוח,
// ותמיד מסתיימת ב-catch שמחזיר 500 — כדי שהשרת לא יקרוס
// ה-try עוטף רק את הקריאה ל-service; שליחת התגובה נעשית רק בנתיב ההצלחה

const studentService = require('../services/studentService');
const BaseController = require('./BaseController');

async function getAll(req, res) {
  let students;
  try {
    students = await studentService.getAllStudents();
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: students });
}

async function getById(req, res) {
  let student;
  try {
    student = await studentService.getStudentById(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: student });
}

async function create(req, res) {
  let newStudent;
  try {
    newStudent = await studentService.createStudent(req.body);
  } catch (err) {
    // תופס גם שגיאת ולידציה סינכרונית וגם דחייה של ה-Service
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.status(201).json({ success: true, data: newStudent });
}

async function update(req, res) {
  let student;
  try {
    student = await studentService.updateStudent(req.params.id, req.body);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: student });
}

async function remove(req, res) {
  try {
    await studentService.deleteStudent(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: { message: 'Deleted successfully' } });
}

module.exports = { getAll, getById, create, update, remove };
