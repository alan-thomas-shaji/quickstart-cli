const inquirer = require('inquirer').default;
const logger = require('./utils/logger');

class Wizard {
  constructor() {
    this.stacks = require('./config/stacks.json');
  }

  async run(projectName = null) {
    try {
      logger.header('QuickStart Interactive Wizard');
      
      const answers = await this.collectAnswers(projectName);
      return answers;
    } catch (error) {
      if (error.isTtyError) {
        logger.error('Prompt couldn\'t be rendered in the current environment');
      } else {
        logger.error(`Wizard Error: ${error.message}`);
      }
      throw error;
    }
  }

  async collectAnswers(projectName = null) {
    const answers = {};

    // Get project name if not provided
    if (!projectName) {
      const nameAnswer = await inquirer.prompt([
        {
          type: 'input',
          name: 'projectName',
          message: 'What would you like to name your project?',
          validate: (input) => {
            if (!input.trim()) {
              return 'Project name is required';
            }
            if (!/^[a-zA-Z0-9-_]+$/.test(input.trim())) {
              return 'Project name can only contain letters, numbers, hyphens, and underscores';
            }
            return true;
          },
          filter: (input) => input.trim()
        }
      ]);
      answers.projectName = nameAnswer.projectName;
    } else {
      answers.projectName = projectName;
    }

    // Get project type
    const typeAnswer = await inquirer.prompt([
      {
        type: 'list',
        name: 'projectType',
        message: 'What type of project would you like to create?',
        choices: [
          {
            name: 'Frontend Only - A client-side application (React, Vue, Svelte)',
            value: 'frontend'
          },
          {
            name: 'Backend Only - A server-side application (Express, Flask)',
            value: 'backend'
          },
          {
            name: 'Full-Stack Monolith - Frontend and backend in one repository',
            value: 'monolith'
          },
          {
            name: 'Microservices - Multiple services in separate directories',
            value: 'microservice'
          }
        ]
      }
    ]);
    answers.projectType = typeAnswer.projectType;

    // Get specific technology stack based on project type
    const stackAnswer = await this.getStackChoice(answers.projectType);
    answers.stack = stackAnswer.stack;

    // Get additional options
    const optionsAnswer = await this.getAdditionalOptions(answers.stack);
    answers.options = optionsAnswer;

    return answers;
  }

  async getStackChoice(projectType) {
    const availableStacks = this.stacks[projectType];
    
    if (!availableStacks || Object.keys(availableStacks).length === 0) {
      throw new Error(`No stacks available for project type: ${projectType}`);
    }

    const choices = Object.entries(availableStacks).map(([key, stack]) => ({
      name: `${stack.name} - ${stack.description}`,
      value: key
    }));

    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'stack',
        message: `Choose your ${projectType} technology stack:`,
        choices: choices
      }
    ]);

    return answer;
  }

  async getAdditionalOptions(selectedStack) {
    const stackConfig = this.getStackConfig(selectedStack);
    const options = {};

    // Ask for confirmation
    const confirmAnswer = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: `Create project "${this.getProjectName()}" with ${stackConfig.name}?`,
        default: true
      }
    ]);

    if (!confirmAnswer.confirm) {
      throw new Error('Project creation cancelled by user');
    }

    // Ask for additional options based on stack type
    if (stackConfig.type === 'microservice') {
      const microserviceAnswer = await inquirer.prompt([
        {
          type: 'checkbox',
          name: 'services',
          message: 'Which services would you like to include?',
          choices: [
            { name: 'Frontend Service', value: 'frontend', checked: true },
            { name: 'Authentication Service', value: 'auth', checked: true },
            { name: 'API Service', value: 'api', checked: true },
            { name: 'Database Service', value: 'database', checked: false }
          ]
        }
      ]);
      options.services = microserviceAnswer.services;
    }

    // Ask about package manager preference for Node.js projects
    if (this.isNodeProject(selectedStack)) {
      const packageManagerAnswer = await inquirer.prompt([
        {
          type: 'list',
          name: 'packageManager',
          message: 'Which package manager would you prefer?',
          choices: [
            { name: 'npm (default)', value: 'npm' },
            { name: 'yarn', value: 'yarn' },
            { name: 'pnpm', value: 'pnpm' }
          ],
          default: 'npm'
        }
      ]);
      options.packageManager = packageManagerAnswer.packageManager;
    }

    // Ask about Python virtual environment for Python projects
    if (this.isPythonProject(selectedStack)) {
      const venvAnswer = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'createVenv',
          message: 'Create a Python virtual environment?',
          default: true
        }
      ]);
      options.createVenv = venvAnswer.createVenv;
    }

    return options;
  }

  getStackConfig(stackName) {
    for (const category of Object.values(this.stacks)) {
      if (category[stackName]) {
        return category[stackName];
      }
    }
    throw new Error(`Stack configuration not found: ${stackName}`);
  }

  getProjectName() {
    // This would need to be passed from the main flow
    // For now, return a placeholder
    return 'my-project';
  }

  isNodeProject(stackName) {
    const stackConfig = this.getStackConfig(stackName);
    return stackConfig.setupCommands.some(cmd => 
      cmd.command.includes('npm') || cmd.command.includes('yarn') || cmd.command.includes('pnpm')
    );
  }

  isPythonProject(stackName) {
    const stackConfig = this.getStackConfig(stackName);
    return stackConfig.setupCommands.some(cmd => 
      cmd.command.includes('python') || cmd.command.includes('pip') || cmd.command.includes('venv')
    );
  }

  // Helper method to get all available stacks for validation
  getAllStacks() {
    const allStacks = {};
    Object.values(this.stacks).forEach(category => {
      Object.assign(allStacks, category);
    });
    return allStacks;
  }

  // Helper method to validate if a stack exists
  isValidStack(stackName) {
    return !!this.getAllStacks()[stackName];
  }

  // Helper method to get stack by name
  getStackByName(stackName) {
    return this.getAllStacks()[stackName];
  }
}

module.exports = Wizard;
