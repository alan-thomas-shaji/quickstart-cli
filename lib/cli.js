const { Command } = require('commander');
const chalk = require('chalk');
const logger = require('./utils/logger');

class CLI {
  constructor() {
    this.program = new Command();
    this.setupCommands();
  }

  setupCommands() {
    this.program
      .name('quickstart')
      .description('A zero-configuration command-line tool that bootstraps full-stack and single-tech projects')
      .version('1.0.0')
      .option('-v, --verbose', 'Enable verbose logging')
      .option('-y, --yes', 'Skip confirmation prompts')
      .argument('[project-name]', 'Name of the project to create')
      .option('-s, --stack <stack-name>', 'Technology stack to use (e.g., react, vue, express, flask, react-express, vue-flask, react-express-pg)')
      .action((projectName, options) => {
        this.handleCommand(projectName, options);
      });

    // Add help command
    this.program
      .command('list')
      .description('List all available technology stacks')
      .action(() => {
        this.listStacks();
        process.exit(0);
      });

    // Add help command for stacks
    this.program
      .command('stacks')
      .description('Show detailed information about available stacks')
      .action(() => {
        this.showStacksInfo();
        process.exit(0);
      });
  }

  async handleCommand(projectName, options) {
    try {
      // Set verbose mode
      if (options && options.verbose) {
        logger.setVerbose(true);
      }

      // Show header
      logger.header('QuickStart CLI');

      // Validate arguments
      const validation = this.validateArguments(projectName, options || {});
      if (!validation.valid) {
        logger.error(validation.message);
        process.exit(1);
      }

      // Return parsed arguments for use by other modules
      return {
        projectName: projectName || null,
        stack: (options && options.stack) || null,
        verbose: (options && options.verbose) || false,
        skipConfirm: (options && options.yes) || false
      };
    } catch (error) {
      logger.error(`CLI Error: ${error.message}`);
      process.exit(1);
    }
  }

  validateArguments(projectName, options) {
    // If no arguments provided, this is valid (will trigger interactive mode)
    if (!projectName && !options.stack) {
      return { valid: true };
    }

    // If stack is provided but no project name, this is invalid
    if (options.stack && !projectName) {
      return {
        valid: false,
        message: 'Project name is required when specifying a stack. Usage: quickstart <project-name> --stack <stack-name>'
      };
    }

    // If project name is provided but no stack, this is valid (will trigger interactive mode for stack selection)
    if (projectName && !options.stack) {
      return { valid: true };
    }

    // Both provided - validate stack exists
    if (options.stack) {
      const stacks = this.getAvailableStacks();
      const stackExists = Object.values(stacks).some(category => 
        Object.keys(category).includes(options.stack)
      );

      if (!stackExists) {
        return {
          valid: false,
          message: `Unknown stack: ${options.stack}. Use 'quickstart list' to see available stacks.`
        };
      }
    }

    return { valid: true };
  }

  getAvailableStacks() {
    try {
      const stacks = require('./config/stacks.json');
      return stacks;
    } catch (error) {
      logger.error('Failed to load stacks configuration');
      return {};
    }
  }

  listStacks() {
    logger.header('Available Technology Stacks');
    
    const stacks = this.getAvailableStacks();
    
    Object.entries(stacks).forEach(([category, stackList]) => {
      logger.subheader(category.charAt(0).toUpperCase() + category.slice(1) + ' Stacks');
      
      Object.entries(stackList).forEach(([key, stack]) => {
        logger.listItem(`${chalk.bold(key)} - ${stack.description}`);
      });
    });

    logger.newline();
    logger.info('Use: quickstart <project-name> --stack <stack-name>');
    logger.info('Or run: quickstart (without arguments) for interactive mode');
  }

  showStacksInfo() {
    logger.header('Detailed Stack Information');
    
    const stacks = this.getAvailableStacks();
    
    Object.entries(stacks).forEach(([category, stackList]) => {
      logger.subheader(category.charAt(0).toUpperCase() + category.slice(1) + ' Stacks');
      
      Object.entries(stackList).forEach(([key, stack]) => {
        logger.info(`${chalk.bold(key)}`);
        logger.listItem(`Name: ${stack.name}`, 1);
        logger.listItem(`Type: ${stack.type}`, 1);
        logger.listItem(`Description: ${stack.description}`, 1);
        logger.listItem(`Start Command: ${stack.startCommand}`, 1);
        logger.newline();
      });
    });
  }

  parse() {
    return this.program.parse();
  }

  getProgram() {
    return this.program;
  }
}

module.exports = CLI;
