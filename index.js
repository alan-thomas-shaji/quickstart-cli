#!/usr/bin/env node

const CLI = require('./lib/cli');
const Wizard = require('./lib/wizard');
const Generator = require('./lib/generator');
const logger = require('./lib/utils/logger');

class QuickStartApp {
  constructor() {
    this.cli = new CLI();
    this.wizard = new Wizard();
    this.generator = new Generator();
  }

  async run() {
    try {
      // Parse command line arguments
      this.cli.parse();
      
      // Get the parsed arguments
      const program = this.cli.getProgram();
      const projectNameArg = program.args[0];
      const options = program.opts();
      
      const cliArgs = await this.cli.handleCommand(projectNameArg, options);

      // If no arguments provided, show help
      if (!cliArgs) {
        this.cli.getProgram().help();
        return;
      }

      // Determine if we need to run the wizard
      const needsWizard = !cliArgs.stack || !cliArgs.projectName;

      let projectName = cliArgs.projectName;
      let stackName = cliArgs.stack;
      let wizardOptions = {};

      if (needsWizard) {
        // Run interactive wizard
        const wizardAnswers = await this.wizard.run(projectName);
        projectName = wizardAnswers.projectName;
        stackName = wizardAnswers.stack;
        wizardOptions = wizardAnswers.options || {};
      }

      // Create the project
      await this.generator.createProject(projectName, stackName, wizardOptions);

    } catch (error) {
      logger.error(`Application Error: ${error.message}`);
      
      // Show helpful error messages
      if (error.message.includes('Git is not installed')) {
        logger.info('Please install Git from: https://git-scm.com/downloads');
      } else if (error.message.includes('Node.js')) {
        logger.info('Please install Node.js from: https://nodejs.org/');
      } else if (error.message.includes('Python')) {
        logger.info('Please install Python from: https://python.org/downloads/');
      } else if (error.message.includes('Directory already exists')) {
        logger.info('Please choose a different project name or remove the existing directory');
      }

      process.exit(1);
    }
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
  process.exit(1);
});

// Handle SIGINT (Ctrl+C)
process.on('SIGINT', () => {
  logger.newline();
  logger.warning('Operation cancelled by user');
  process.exit(0);
});

// Run the application
if (require.main === module) {
  const app = new QuickStartApp();
  app.run().catch((error) => {
    logger.error(`Fatal Error: ${error.message}`);
    process.exit(1);
  });
}

module.exports = QuickStartApp;
