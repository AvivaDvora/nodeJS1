// controllers/courseController.js
// תפקיד: תרגום בין HTTP ללוגיקה עסקית של קורסים
// כל פונקציה ממתינה ל-Promise מה-service עם await, ומחזירה ללקוח,
// ותמיד מסתיימת ב-catch שמחזיר 500 — כדי שהשרת לא יקרוס
// ה-try עוטף רק את הקריאה ל-service; שליחת התגובה נעשית רק בנתיב ההצלחה

const courseService = require('../services/courseService');
const BaseController = require('./BaseController');

async function getAll(req, res) {
  let courses;
  try {
    courses = await courseService.getAllCourses();
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: courses });
}

async function getById(req, res) {
  let course;
  try {
    course = await courseService.getCourseById(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: course });
}

async function create(req, res) {
  let newCourse;
  try {
    newCourse = await courseService.createCourse(req.body);
  } catch (err) {
    // תופס גם שגיאת ולידציה סינכרונית וגם דחייה של ה-Service
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.status(201).json({ success: true, data: newCourse });
}

async function update(req, res) {
  let course;
  try {
    course = await courseService.updateCourse(req.params.id, req.body);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: course });
}

async function remove(req, res) {
  try {
    await courseService.deleteCourse(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: { message: 'Deleted successfully' } });
}

module.exports = { getAll, getById, create, update, remove };
