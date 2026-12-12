import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

export function loadTraineeData() {
  if (!fs.existsSync(TRAINEE_DATA_FILE_PATH)) {
    return [];
  }
  const text = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf-8');
  return JSON.parse(text);
}

export function saveTraineeData(trainees) {
  const text = JSON.stringify(trainees, null, 2);
  fs.writeFileSync(TRAINEE_DATA_FILE_PATH, text);
}

export function loadCourseData() {
  if (!fs.existsSync(COURSE_DATA_FILE_PATH)) {
    return [];
  }
  const text = fs.readFileSync(COURSE_DATA_FILE_PATH, 'utf-8');
  return JSON.parse(text);
}

export function saveCourseData(courses) {
  const text = JSON.stringify(courses, null, 2);
  fs.writeFileSync(COURSE_DATA_FILE_PATH, text);
}
