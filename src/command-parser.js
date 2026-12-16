import { yellow, red, green } from './constants.js';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
export function parseCommand(command, subCommand, args = []) {
  try {
    if (!command || !subCommand) {
      console.log(
        `${red('Please enter valid command. <TRAINEE|COURSE> <GET|DELETE|SEARCH|UPDATE>')}`
      );
      return;
    }
    command = String(command).trim().toUpperCase();
    subCommand = String(subCommand).trim().toUpperCase();
    const safeArgs = Array.isArray(args) ? args : [];

    if (command === 'TRAINEE') {
      handleTraineeCommand(subCommand, safeArgs);
    } else if (command === 'COURSE') {
      handleCourseCommand(subCommand, safeArgs);
    } else {
      console.log(
        `There is no ${red(command)} command. Please choose valid command. <command> TRAINEE|COURSE`
      );
    }
  } catch (error) {
    console.log(`Error: please enter valid command. ${red(error.message)}`);
  }
}
