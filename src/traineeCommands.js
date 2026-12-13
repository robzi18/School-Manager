import { saveTraineeData, loadTraineeData } from './storage.js';

const allTrainee = loadTraineeData();
import { red, green, yellow, breaker } from './constants.js';

function addTrainee() {
  // TODO: Implement the logic
}

function updateTrainee() {
  // TODO: Implement the logic
}

function deleteTrainee() {
  // TODO: Implement the logic
}

function fetchTraineeById(id) {
  let searchedTrainee;
  try {
    if (!Array.isArray(allTrainee)) {
      console.log(
        `Error while loading, ${red('loaded data has wrong form. ')}`
      );
    } else {
      searchedTrainee = allTrainee.filter((trainee) => trainee.id === id);
    }
    if (!searchedTrainee) {
      console.log(`There is no trainee with this ID.`);
    } else {
      console.log(`${green(breaker)}`);
      console.log(`The Searched Trainee is:\n`);
      searchedTrainee.forEach((trainee) => {
        console.log(
          `FirstName: ${trainee.firstName} LastName: ${trainee.lastName}`
        );
      });
    }
  } catch (error) {
    console.log(`Error while fetching trainee by ID. ${red(error.message)}`);
  }
}
function fetchTraineeByName(name) {
  let searchedTrainee;
  try {
    if (!Array.isArray(allTrainee)) {
      console.log(
        `Error while loading, ${red('loaded data has wrong form. ')}`
      );
    } else {
      searchedTrainee = allTrainee.filter(
        (trainee) => trainee.firstName === name || trainee.lastName === name
      );
    }
    if (!searchedTrainee) {
      console.log(`There is no trainee with this Name.`);
    } else {
      console.log(`${green(breaker)}`);
      console.log(`The Searched Trainee is:\n`);
      searchedTrainee.forEach((trainee) => {
        console.log(
          `FirstName: ${trainee.firstName} LastName: ${trainee.lastName}`
        );
      });
    }
  } catch (error) {
    console.log(`Error while fetching trainee by ID. ${red(error.message)}`);
  }
}

function fetchAllTrainees() {
  try {
    if (!Array.isArray(allTrainee)) {
      console.log(
        `Error while loading, ${red('loaded data has wrong form. ')}`
      );
    } else {
      console.log(`${green(breaker)}`);
      console.log(`All the trainees!`);
      allTrainee.forEach((trainee) => {
        console.log(
          `FirstName: ${trainee.firstName} LastName: ${trainee.lastName}`
        );
      });
    }
  } catch (error) {
    console.log(`Error while fetching trainees.${red(error.message)}`);
  }
}

export function handleTraineeCommand(subcommand, args) {
  // Read the subcommand and call the appropriate function with the arguments
}
export { fetchAllTrainees, fetchTraineeById, fetchTraineeByName };
