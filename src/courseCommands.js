import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';
import { red } from './constants.js';

function addCourse(args) {
  const name = args[0];
  const startDate = args[1];
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!name || !startDate) {
    console.log(red('ERROR: Must provide course name and start date'));
    return;
  }

  if (!datePattern.test(startDate)) {
    console.log(red('ERROR: Invalid start date. Must be in yyyy-MM-dd format'));
    return;
  }

  const courses = loadCourseData();

  let id = Math.floor(Math.random() * 100000);
  while (courses.some((course) => course.id === id)) {
    id = Math.floor(Math.random() * 100000);
  }

  const newCourse = { id, name, startDate, participants: [] };
  courses.push(newCourse);
  saveCourseData(courses);

  console.log(`CREATED: ${id} ${name} ${startDate}`);
}

function updateCourse(args) {
  const id = Number(args[0]);
  const name = args[1];
  const startDate = args[2];

  if (!args[0] || !name || !startDate) {
    console.log(red('ERROR: Must provide ID, name and start date.'));
    return;
  }

  const courses = loadCourseData();
  const course = courses.find((course) => course.id === id);

  if (!course) {
    console.log(red(`ERROR: Course with ID ${args[0]} does not exist`));
    return;
  }

  course.name = name;
  course.startDate = startDate;
  saveCourseData(courses);

  console.log(`UPDATED: ${id} ${name} ${startDate}`);
}

function deleteCourse(args) {
  const id = Number(args[0]);
  const courses = loadCourseData();
  const index = courses.findIndex((course) => course.id === id);

  if (index === -1) {
    console.log(red(`ERROR: Course with ID ${args[0]} does not exist`));
    return;
  }

  const course = courses[index];
  courses.splice(index, 1);
  saveCourseData(courses);

  console.log(`DELETED: ${course.id} ${course.name}`);
}

function joinCourse(args) {
  const courseId = Number(args[0]);
  const traineeId = Number(args[1]);

  if (!args[0] || !args[1]) {
    console.log(red('ERROR: Must provide course ID and trainee ID'));
    return;
  }

  const courses = loadCourseData();
  const course = courses.find((course) => course.id === courseId);
  if (!course) {
    console.log(red(`ERROR: Course with ID ${args[0]} does not exist`));
    return;
  }

  const trainees = loadTraineeData();
  const trainee = trainees.find((trainee) => Number(trainee.id) === traineeId);
  if (!trainee) {
    console.log(red(`ERROR: Trainee with ID ${args[1]} does not exist`));
    return;
  }

  if (course.participants.includes(traineeId)) {
    console.log(red('ERROR: The Trainee has already joined this course'));
    return;
  }

  if (course.participants.length >= 20) {
    console.log(red('ERROR: The course is full.'));
    return;
  }

  const traineeCourses = courses.filter((c) =>
    c.participants.includes(traineeId)
  );
  if (traineeCourses.length >= 5) {
    console.log(
      red('ERROR: A trainee is not allowed to join more than 5 courses.')
    );
    return;
  }

  course.participants.push(traineeId);
  saveCourseData(courses);

  console.log(`${trainee.firstName} ${trainee.lastName} Joined ${course.name}`);
}

function leaveCourse(args) {
  const courseId = Number(args[0]);
  const traineeId = Number(args[1]);

  if (!args[0] || !args[1]) {
    console.log(red('ERROR: Must provide course ID and trainee ID'));
    return;
  }

  const courses = loadCourseData();
  const course = courses.find((course) => course.id === courseId);
  if (!course) {
    console.log(red(`ERROR: Course with ID ${args[0]} does not exist`));
    return;
  }

  const trainees = loadTraineeData();
  const trainee = trainees.find((trainee) => Number(trainee.id) === traineeId);
  if (!trainee) {
    console.log(red(`ERROR: Trainee with ID ${args[1]} does not exist`));
    return;
  }

  if (!course.participants.includes(traineeId)) {
    console.log(red('ERROR: The Trainee did not join the course'));
    return;
  }

  course.participants = course.participants.filter((id) => id !== traineeId);
  saveCourseData(courses);

  console.log(`${trainee.firstName} ${trainee.lastName} Left ${course.name}`);
}

function getCourse(args) {
  const courseId = Number(args[0]);
  const courses = loadCourseData();
  const course = courses.find((course) => course.id === courseId);

  if (!course) {
    console.log(red(`ERROR: Course with ID ${args[0]} does not exist`));
    return;
  }

  console.log(`${course.id} ${course.name} ${course.startDate}`);
  console.log(`Participants (${course.participants.length}):`);

  const trainees = loadTraineeData();
  for (const traineeId of course.participants) {
    const trainee = trainees.find((trainee) => Number(trainee.id) === traineeId);
    if (!trainee) continue;
    console.log(`- ${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  }
}

function getAllCourses() {
  const courses = loadCourseData();
  courses.sort((a, b) => a.startDate.localeCompare(b.startDate));

  console.log('Courses:');
  for (const course of courses) {
    const count = course.participants.length;
    const full = count >= 20 ? ' FULL' : '';
    console.log(
      `${course.id} ${course.name} ${course.startDate} ${count}${full}`
    );
  }

  console.log('');
  console.log(`Total: ${courses.length}`);
}

export function handleCourseCommand(subcommand, args) {
  if (subcommand === 'ADD') {
    addCourse(args);
  } else if (subcommand === 'UPDATE') {
    updateCourse(args);
  } else if (subcommand === 'DELETE') {
    deleteCourse(args);
  } else if (subcommand === 'JOIN') {
    joinCourse(args);
  } else if (subcommand === 'LEAVE') {
    leaveCourse(args);
  } else if (subcommand === 'GET') {
    getCourse(args);
  } else if (subcommand === 'GETALL') {
    getAllCourses();
  } else {
    console.log(red('Unknown course command'));
  }
}