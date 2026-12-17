// data/courses.js
// תפקיד: שכבת נתונים של קורסים — קוראת וכותבת ל-courses.json
// כל פונקציה מחזירה Promise (הנתונים מגיעים מהדיסק, לא מהזיכרון)

const { createFileStore } = require('./fileStore');

const store = createFileStore('courses.json', 41);
const { readAll, writeAll, allocateId } = store;

async function getAll() {
  return await readAll();
}

async function getById(id) {
  const courses = await readAll();
  return courses.find((course) => course.id === parseInt(id));
}

async function create({ name, description, instructor, capacity }) {
  const courses = await readAll();
  const newCourse = {
    id: allocateId(courses),
    name,
    description,
    instructor,
    capacity
  };
  courses.push(newCourse);
  await writeAll(courses);
  return newCourse;
}

async function update(id, { name, description, instructor, capacity }) {
  const courses = await readAll();
  const course = courses.find((course) => course.id === parseInt(id));
  if (!course) return null;
  if (name !== undefined) course.name = name;
  if (description !== undefined) course.description = description;
  if (instructor !== undefined) course.instructor = instructor;
  if (capacity !== undefined) course.capacity = capacity;
  await writeAll(courses);
  return course;
}

async function remove(id) {
  const courses = await readAll();
  const index = courses.findIndex((course) => course.id === parseInt(id));
  if (index === -1) return null;
  const [removed] = courses.splice(index, 1);
  await writeAll(courses);
  return removed;
}

module.exports = { getAll, getById, create, update, remove };
