import promptSync from 'prompt-sync';
const prompt = promptSync();

import { saveTraineeData, loadTraineeData } from './storage.js';
let allTrainee = loadTraineeData();
import { red, green, yellow, breaker } from './constants.js';

// ======================
function ensureTraineeArray() {
  if (!Array.isArray(allTrainee)) {
    console.log(`Error while loading, ${red('loaded data has wrong form.')}`);
    return false;
  }
  return true;
}

function formatFirstLetterUpper(str) {
  const cleaned = str.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
}

function isValidTrainee(trainee) {
  if (!trainee || typeof trainee !== 'object') return false;
  if (
    typeof trainee.firstName !== 'string' ||
    typeof trainee.lastName !== 'string'
  ) {
    return false;
  }

  const nameRegex = /^[\p{L} -]+$/u;
  for (const key of ['firstName', 'lastName']) {
    const cleaned = trainee[key].trim();
    if (!cleaned || !nameRegex.test(cleaned)) {
      return false;
    }
  }
  return true;
}
function generateUniqueId() {
  let trainees = allTrainee;

  const existingIds = [];

  if (Array.isArray(trainees)) {
    for (let i = 0; i < trainees.length; i++) {
      const trainee = trainees[i];
      if (trainee && trainee.id !== undefined) {
        existingIds.push(String(trainee.id));
      }
    }
  }

  let newId = '';
  let isDuplicate = true;

  while (isDuplicate) {
    const randomNum = Math.floor(Math.random() * 100000);
    newId = String(randomNum).padStart(5, '0');
    isDuplicate = existingIds.includes(newId);
  }

  return newId;
}

// ======================

function addTrainee(firstName, lastName) {
  try {
    if (!ensureTraineeArray()) return;

    console.log('\nAdd details of the New Trainee');
    console.log(`${green(breaker)}`);

    firstName = formatFirstLetterUpper(firstName);
    lastName = formatFirstLetterUpper(lastName);

    const newTrainee = { id: generateUniqueId(), firstName, lastName };

    if (!isValidTrainee(newTrainee)) {
      console.log(
        red('Please enter valid names (letters, spaces, or hyphens only).')
      );
      return;
    }

    const confirm = prompt(
      `Do you want to add ${yellow(newTrainee.firstName)} ${yellow(newTrainee.lastName)}? (Y/N): `
    )
      .trim()
      .toUpperCase();

    if (confirm === 'Y') {
      allTrainee = [...allTrainee, newTrainee];
      saveTraineeData(allTrainee);
      console.log(
        `<${green(firstName)}> <${green(lastName)}> is added successfully.`
      );
    } else {
      console.log(`Adding new trainee is Cancelled.`);
    }
  } catch (error) {
    console.log(`Error while adding trainee. ${red(error.message)}`);
  }
}

function updateTrainee(id, firstName, lastName) {
  firstName = formatFirstLetterUpper(firstName);
  lastName = formatFirstLetterUpper(lastName);
  if (firstName === '' || lastName === '') {
    console.log(`First Name and Last Name are required.`);
    return;
  }
  try {
    let updatedTrainee;
    if (!ensureTraineeArray()) {
      return;
    }

    const matches = allTrainee.filter(
      (trainee) => String(trainee.id) === String(id)
    );

    if (matches.length === 0) {
      console.log(`${red(`ERROR: Trainee with ID <${id}> does not exist`)}`);
      return;
    }

    const existing = matches[0];
    console.log(breaker);
    console.log(
      `Current trainee> First Name: ${existing.firstName} | Last Name: ${existing.lastName}`
    );
    updatedTrainee = {
      firstName: firstName,
      lastName: lastName,
    };

    if (!isValidTrainee(updatedTrainee)) {
      console.log(
        red('Please enter valid names (letters, spaces, or hyphens only).')
      );
      return;
    }
    updatedTrainee = {
      ...existing,
      firstName,
      lastName,
    };

    const confirmSave = prompt(
      `Save changes for ID ${updatedTrainee.id}: ${updatedTrainee.firstName} ${updatedTrainee.lastName}? (Y/N): `
    )
      .trim()
      .toUpperCase();

    if (confirmSave === 'Y') {
      allTrainee = allTrainee.map((trainee) =>
        String(trainee.id) === String(id) ? updatedTrainee : trainee
      );

      saveTraineeData(allTrainee);
      console.log(`${green('Trainee details are updated successfully.')}`);
      console.log(`UPDATED: <${id}> <${firstName}> <${lastName}>`);
    } else {
      console.log('Update cancelled.');
    }
  } catch (error) {
    console.log(`Error while updating the trainee. ${red(error.message)}`);
  }
}

function deleteTrainee(id) {
  try {
    if (!ensureTraineeArray()) {
      return;
    }
    const targetTrainee = allTrainee.find(
      (trainee) => String(trainee.id) === String(id)
    );

    if (!targetTrainee) {
      console.log(`${red(`ERROR: Trainee with ID <${id}> does not exist`)}`);
      return;
    }

    const filteredTrainees = allTrainee.filter(
      (trainee) => String(trainee.id) !== String(id)
    );

    console.log(breaker);
    console.log(
      `First Name: ${targetTrainee.firstName} | Last Name: ${targetTrainee.lastName}`
    );

    const confirmDelete = prompt(
      `Are you sure you want to delete ${targetTrainee.firstName} ${targetTrainee.lastName}? (Y/N): `
    )
      .trim()
      .toUpperCase();

    if (confirmDelete === 'Y') {
      allTrainee = filteredTrainees;
      saveTraineeData(allTrainee);
      console.log(green('Trainee deleted successfully.'));
      console.log(
        `DELETED: <${id}> <${targetTrainee.firstName}> <${targetTrainee.lastName}>`
      );
    } else {
      console.log('Delete cancelled.');
    }
  } catch (error) {
    console.log(`Error while deleting the trainee. ${red(error.message)}`);
  }
}

function fetchTraineeById(id) {
  let searchedTrainee;
  try {
    if (!ensureTraineeArray()) {
      return;
    } else {
      searchedTrainee = allTrainee.filter((trainee) => trainee.id === id);
    }
    if (searchedTrainee.length == 0) {
      console.log(`There is no trainee with ID ${red(id)}.`);
    } else {
      console.log(`${green(breaker)}`);
      console.log(`The Searched Trainee is:\n`);

      searchedTrainee.forEach((trainee) => {
        console.log(
          `<${trainee.id}> FirstName: <${trainee.firstName}> LastName: <${trainee.lastName}>`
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
    if (!ensureTraineeArray()) {
      return;
    }

    if (typeof name !== 'string' || !name.trim()) {
      console.log('Please provide a valid name to search.');
      return;
    }

    const query = name.trim().toUpperCase();

    searchedTrainee = allTrainee.filter((trainee) => {
      const firstName =
        typeof trainee?.firstName === 'string'
          ? trainee.firstName.toUpperCase()
          : '';
      const lastName =
        typeof trainee?.lastName === 'string'
          ? trainee.lastName.toUpperCase()
          : '';

      return firstName.includes(query) || lastName.includes(query);
    });

    if (searchedTrainee.length === 0) {
      console.log(`There is no trainee matching "${name}".`);
    } else {
      console.log(`${green(breaker)}`);
      console.log(`The Search results for: ${green(query)}\n`);
      searchedTrainee.forEach((trainee) => {
        console.log(
          `<${trainee.id}> FirstName: <${trainee.firstName}> LastName: <${trainee.lastName}>`
        );
      });
    }
  } catch (error) {
    console.log(`Error while fetching trainee by name. ${red(error.message)}`);
  }
}
function fetchAllTrainees() {
  try {
    allTrainee = loadTraineeData();
    if (!Array.isArray(allTrainee)) {
      console.log(
        `Error while loading, ${red('loaded data has wrong form. ')}`
      );
    } else if (allTrainee.length === 0) {
      console.log(`There are no trainees in the file.`);
      return;
    } else {
      console.log(`All Trainees!`);
      console.log(`${green(breaker)}`);
      allTrainee.forEach((trainee) => {
        console.log(
          `<${trainee.id}> <${trainee.firstName}>  <${trainee.lastName}>`
        );
      });
      console.log(`\n Total: ${allTrainee.length}`);
    }
  } catch (error) {
    console.log(`Error while fetching trainees.${red(error.message)}`);
  }
}

export function handleTraineeCommand(subCommand, args = args ? args : []) {
  switch (subCommand) {
    case 'ADD': {
      if (
        args[0] === undefined ||
        args[0] === '' ||
        args[1] === undefined ||
        args[1] === ''
      ) {
        console.log(`${red('ERROR: Must provide first and last name')}`);
        return;
      }
      addTrainee(args[0], args[1]);
      break;
    }
    case 'UPDATE': {
      if (
        args[1] === undefined ||
        args[1] === '' ||
        args[2] === undefined ||
        args[2] === ''
      ) {
        console.log(`${red('ERROR: Must provide first and last name')}`);
        return;
      }
      updateTrainee(String(args[0]), args[1], args[2]);
      break;
    }
    case 'ALL': {
      fetchAllTrainees();
      break;
    }
    case 'GET': {
      let value = args[0];
      value = String(value);

      if (value === undefined || value === '' || args.length === 0) {
        console.log(`${red('ERROR: Must provide ID to fetch a trainee')}`);
        return;
      } else {
        fetchTraineeById(value);
      }
      break;
    }
    case 'SEARCH': {
      let value = args[0];
      value = String(value);
      if (value === undefined || value === '' || args.length === 0) {
        console.log(`${red('ERROR: Must provide NAME to search a trainee')}`);
        return;
      } else {
        fetchTraineeByName(value);
      }
      break;
    }

    case 'DELETE': {
      const id = String(args[0]);
      if (id === undefined || id === '') {
        console.log(`${red('ERROR: Must provide ID to delete a trainee.')}`);
        return;
      }
      deleteTrainee(id);
      break;
    }
    default: {
      console.log(
        `There is no ${red(subCommand)} Sub Command. Please choose write valid sub command.<command> <all/update/delete/>`
      );
    }
  }
}
