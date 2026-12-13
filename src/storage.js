import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { red, green, yellow, breaker } from './constants.js';

const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);

const TRAINEE_DATA_FILE_PATH = path.join(
  __dirname,
  '..',
  'data',
  'trainees.json'
); // the old hard coded path was not working while to run it index.js bc that only works for files in the same path.
const COURSE_DATA_FILE_PATH = path.join(
  __dirname,
  '..',
  'data',
  'courses.json'
);

export function loadTraineeData() {
  try {
    if (!fs.existsSync(TRAINEE_DATA_FILE_PATH)) {
      console.log(
        `No trainee file found at ${red(TRAINEE_DATA_FILE_PATH)}. Returning an empty array.`
      );
      return [];
    }

    const text = fs.readFileSync(TRAINEE_DATA_FILE_PATH, 'utf-8');
    const parsedTrainees = JSON.parse(text);
    return parsedTrainees;
  } catch (error) {
    console.log(`file doesn't exist ${red(error.message)}`);
  }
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
