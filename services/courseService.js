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

async function createCourse({ name, description, instructor, capacity }) {
  try {
    if (!name || name.trim().length === 0) {
      throw new ValidationError('Name is required');
    }
    if (!description || description.trim().length === 0) {
      throw new ValidationError('Description is required');
    }
    return await courseData.create({
      name: name.trim(),
      description: description.trim()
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
    return await courseData.update(id, {
      name: name ? name.trim() : undefined,
      description: description ? description.trim() : undefined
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
