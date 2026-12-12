import { saveCourseData, loadCourseData } from './storage.js';

function addCourse() {
  // TODO: Implement logic
}

function updateCourse() {
  // TODO: Implement logic
}

function deleteCourse() {
  // TODO: Implement logic
}

function joinCourse() {
  // TODO: Implement logic
}

function leaveCourse() {
  // TODO: Implement logic
}

function getCourse() {
  // TODO: Implement logic
}

function getAllCourses() {
  // TODO: Implement logic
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
    console.log('Unknown course command');
  }
}
