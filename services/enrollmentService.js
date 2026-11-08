// services/enrollmentService.js
// תפקיד: לוגיקה עסקית של הרשמות — ולידציה, בדיקת תקינות קשרים
// כל פונקציה מחזירה Promise; בדיקות תלויות-נתונים יושבות בתוך ה-try

const enrollmentData = require('../data/enrollment');
const studentData = require('../data/students');
const courseData = require('../data/courses');
const { NotFoundError, ValidationError, DuplicateError } = require('../utils/errors');

async function getAllEnrollments() {
  return await enrollmentData.getAll();
}

async function getEnrollmentById(id) {
  try {
    const enrollment = await enrollmentData.getById(id);
    if (!enrollment) {
      throw new NotFoundError('Enrollment not found');
    }
    return enrollment;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function createEnrollment({ studentId, courseId }) {
  try {
    // בדיקת שדות חובה
    if (!studentId || !courseId) {
      throw new ValidationError('Student ID and Course ID are required');
    }

    // הסטודנט והקורס נקראים במקביל — אין תלות ביניהם
    const [student, course] = await Promise.all([
      studentData.getById(studentId),
      courseData.getById(courseId)
    ]);

    if (!student) {
      throw new NotFoundError('Student not found');
    }
    if (!course) {
      throw new NotFoundError('Course not found');
    }

    // בדיקת כפילות — אותו סטודנט לא יכול להירשם פעמיים לאותו קורס
    const existingEnrollments = await enrollmentData.getByStudentId(studentId);
    const alreadyEnrolled = existingEnrollments.find(
      (enroll) => enroll.courseId === parseInt(courseId)
    );
    if (alreadyEnrolled) {
      throw new DuplicateError('Student is already enrolled in this course');
    }

    return await enrollmentData.create({ studentId, courseId });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function updateEnrollment(id, { studentId, courseId }) {
  try {
    const enrollment = await enrollmentData.getById(id);
    if (!enrollment) {
      throw new NotFoundError('Enrollment not found');
    }

    // שתי הבדיקות בלתי תלויות — רצות במקביל
    const [student, course] = await Promise.all([
      studentId !== undefined ? studentData.getById(studentId) : Promise.resolve(true),
      courseId !== undefined ? courseData.getById(courseId) : Promise.resolve(true)
    ]);

    // אם נשלח studentId — בדיקה שהסטודנט החדש קיים
    if (studentId !== undefined && !student) {
      throw new NotFoundError('Student not found');
    }

    // אם נשלח courseId — בדיקה שהקורס החדש קיים
    if (courseId !== undefined && !course) {
      throw new NotFoundError('Course not found');
    }

    // בדיקת כפילות (רק אם אחד השדות השתנה)
    const sid = studentId !== undefined ? parseInt(studentId) : enrollment.studentId;
    const cid = courseId !== undefined ? parseInt(courseId) : enrollment.courseId;

    const existingEnrollments = await enrollmentData.getByStudentId(sid);
    const duplicate = existingEnrollments.find(
      (enroll) => enroll.courseId === cid && enroll.id !== parseInt(id)
    );
    if (duplicate) {
      throw new DuplicateError('Student is already enrolled in this course');
    }

    return await enrollmentData.update(id, { studentId, courseId });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function deleteEnrollment(id) {
  try {
    const enrollment = await enrollmentData.getById(id);
    if (!enrollment) {
      throw new NotFoundError('Enrollment not found');
    }
    return await enrollmentData.remove(id);
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = { getAllEnrollments, getEnrollmentById, createEnrollment, updateEnrollment, deleteEnrollment };
