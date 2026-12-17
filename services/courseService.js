// services/courseService.js
// תפקיד: לוגיקה עסקית של קורסים — ולידציה וכללי עסקים
// כל פונקציה מחזירה Promise; שגיאות נרשמות בלוג וזורמות ל-Controller דרך ה-catch

const courseData = require('../data/courses');
const { NotFoundError, ValidationError } = require('../utils/errors');

async function getAllCourses() {
  return await courseData.getAll();
}

async function getCourseById(id) {
  try {
    const course = await courseData.getById(id);
    if (!course) {
      throw new NotFoundError('Course not found');
    }
    return course;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

// ממיר קיבולת למספר שלם חיובי; מחזיר NaN אם הערך לא תקין
function parseCapacity(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return NaN;
  if (typeof value === 'string' && value.trim() === '') return NaN;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : NaN;
}

async function createCourse({ name, description, instructor, capacity }) {
  try {
    if (!name || name.trim().length === 0) {
      throw new ValidationError('Name is required');
    }
    if (!description || description.trim().length === 0) {
      throw new ValidationError('Description is required');
    }
    if (!instructor || instructor.trim().length === 0) {
      throw new ValidationError('Instructor is required');
    }
    const parsedCapacity = parseCapacity(capacity);
    if (Number.isNaN(parsedCapacity)) {
      throw new ValidationError('Capacity must be a positive integer');
    }
    return await courseData.create({
      name: name.trim(),
      description: description.trim(),
      instructor: instructor.trim(),
      capacity: parsedCapacity
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function updateCourse(id, { name, description, instructor, capacity }) {
  try {
    const course = await courseData.getById(id);
    if (!course) {
      throw new NotFoundError('Course not found');
    }
    if (name !== undefined && name.trim().length === 0) {
      throw new ValidationError('Name cannot be empty');
    }
    if (description !== undefined && description.trim().length === 0) {
      throw new ValidationError('Description cannot be empty');
    }
    if (instructor !== undefined && instructor.trim().length === 0) {
      throw new ValidationError('Instructor cannot be empty');
    }
    let parsedCapacity;
    if (capacity !== undefined) {
      parsedCapacity = parseCapacity(capacity);
      if (Number.isNaN(parsedCapacity)) {
        throw new ValidationError('Capacity must be a positive integer');
      }
    }
    return await courseData.update(id, {
      name: name ? name.trim() : undefined,
      description: description ? description.trim() : undefined,
      instructor: instructor ? instructor.trim() : undefined,
      capacity: parsedCapacity
    });
  } catch (err) {
    console.error(err);
    throw err;
  }
}

async function deleteCourse(id) {
  try {
    const course = await courseData.getById(id);
    if (!course) {
      throw new NotFoundError('Course not found');
    }
    return await courseData.remove(id);
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = { getAllCourses, getCourseById, createCourse, updateCourse, deleteCourse };
