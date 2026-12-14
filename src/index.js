import { parseCommand } from './command-parser.js';
const [, , command, subcommand, ...args] = process.argv;
parseCommand(command, subcommand, args);
