// export function parseCommand(userInput) {

//   // TODO: Implement the logic to parse the user input and return an object with the command, subcommand, and arguments
// }
import { yellow, red, green } from './constants.js';
import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
export function parseCommand(command, subCommand, args = []) {
  try {
    if (!command || !subCommand) {
      console.log(`Please enter valid command. <command> <subCommand>`);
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
    console.log(`Error please enter valid command. ${red(error.message)}`);
  }
}
