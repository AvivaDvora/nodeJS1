// services/studentService.js
// תפקיד: לוגיקה עסקית של סטודנטים — ולידציה וכללי עסקים
// כל פונקציה מחזירה Promise; שגיאות נרשמות בלוג וזורמות ל-Controller דרך ה-catch

const studentData = require('../data/students');
const { NotFoundError, ValidationError } = require('../utils/errors');

async function getAllStudents() {
  return await studentData.getAll();
}

async function getStudentById(id) {
  try {
    const student = await studentData.getById(id);
    if (!student) {
      throw new NotFoundError('Student not found');
    }
    return student;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function createStudent({ name, age }) {
  try {
    if (!name || name.trim().length === 0) {
      throw new ValidationError('Name is required');
    }
    if (age === undefined || age === null) {
      throw new ValidationError('Age is required');
    }
    if (typeof age !== 'number' || age < 1 || age > 120) {
      throw new ValidationError('Age must be a number between 1 and 120');
    }
    return await studentData.create({
      name: name.trim(),
      age
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function updateStudent(id, { name, age }) {
  try {
    const student = await studentData.getById(id);
    if (!student) {
      throw new NotFoundError('Student not found');
    }
    if (name !== undefined && name.trim().length === 0) {
      throw new ValidationError('Name cannot be empty');
    }
    if (age !== undefined) {
      if (typeof age !== 'number' || age < 1 || age > 120) {
        throw new ValidationError('Age must be a number between 1 and 120');
      }
    }
    return await studentData.update(id, {
      name: name ? name.trim() : undefined,
      age: age !== undefined ? age : undefined
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function deleteStudent(id) {
  try {
    const student = await studentData.getById(id);
    if (!student) {
      throw new NotFoundError('Student not found');
    }
    return await studentData.remove(id);
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };
