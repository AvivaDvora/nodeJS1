// controllers/enrollmentController.js
// תפקיד: תרגום בין HTTP ללוגיקה עסקית של הרשמות
// כל פונקציה ממתינה ל-Promise מה-service עם await, ומחזירה ללקוח,
// ותמיד מסתיימת ב-catch שמחזיר 500 — כדי שהשרת לא יקרוס
// ה-try עוטף רק את הקריאה ל-service; שליחת התגובה נעשית רק בנתיב ההצלחה

const enrollmentService = require('../services/enrollmentService');
const BaseController = require('./BaseController');

async function getAll(req, res) {
  let enrollments;
  try {
    enrollments = await enrollmentService.getAllEnrollments();
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: enrollments });
}

async function getById(req, res) {
  let enrollment;
  try {
    enrollment = await enrollmentService.getEnrollmentById(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: enrollment });
}

async function create(req, res) {
  let newEnrollment;
  try {
    newEnrollment = await enrollmentService.createEnrollment(req.body);
  } catch (err) {
    // תופס גם שגיאת ולידציה סינכרונית וגם דחייה של ה-Service
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.status(201).json({ success: true, data: newEnrollment });
}

async function update(req, res) {
  let enrollment;
  try {
    enrollment = await enrollmentService.updateEnrollment(req.params.id, req.body);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: enrollment });
}

async function remove(req, res) {
  try {
    await enrollmentService.deleteEnrollment(req.params.id);
  } catch (err) {
    console.error(err);
    return BaseController.sendError(res, err);
  }
  res.json({ success: true, data: { message: 'Deleted successfully' } });
}

module.exports = { getAll, getById, create, update, remove };
