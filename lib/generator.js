const fs = require('fs-extra');
const path = require('path');
const { execa } = require('execa');
const which = require('which');
const ora = require('ora').default;
const logger = require('./utils/logger');

class Generator {
  constructor() {
    this.stacks = require('./config/stacks.json');
  }

  async createProject(projectName, stackName, options = {}) {
    try {
      logger.header(`Creating Project: ${projectName}`);

      // Validate inputs
      this.validateInputs(projectName, stackName);

      // Get stack configuration
      const stackConfig = this.getStackConfig(stackName);
      if (!stackConfig) {
        throw new Error(`Unknown stack: ${stackName}`);
      }

      // Check prerequisites
      await this.checkPrerequisites(stackConfig);

      // Create project directory
      const projectPath = await this.createProjectDirectory(projectName);

      // Clone template
      await this.cloneTemplate(projectPath, stackConfig);

      // Initialize git
      await this.initializeGit(projectPath);

      // Install dependencies
      await this.installDependencies(projectPath, stackConfig, options);

      // Show success message
      this.showSuccessMessage(projectName, projectPath, stackConfig);

      return projectPath;
    } catch (error) {
      logger.error(`Project creation failed: ${error.message}`);
      throw error;
    }
  }

  validateInputs(projectName, stackName) {
    if (!projectName || !projectName.trim()) {
      throw new Error('Project name is required');
    }

    if (!stackName || !stackName.trim()) {
      throw new Error('Stack name is required');
    }

    // Validate project name format
    if (!/^[a-zA-Z0-9-_]+$/.test(projectName)) {
      throw new Error('Project name can only contain letters, numbers, hyphens, and underscores');
    }

    // Check if directory already exists
    const projectPath = path.resolve(process.cwd(), projectName);
    if (fs.existsSync(projectPath)) {
      throw new Error(`Directory '${projectName}' already exists`);
    }
  }

  getStackConfig(stackName) {
    for (const category of Object.values(this.stacks)) {
      if (category[stackName]) {
        return category[stackName];
      }
    }
    return null;
  }

  async checkPrerequisites(stackConfig) {
    logger.step('Checking prerequisites...');

    // Check if git is installed
    try {
      await which('git');
    } catch (error) {
      throw new Error('Git is not installed. Please install Git and try again.');
    }

    // Check for Node.js if needed
    if (this.isNodeProject(stackConfig)) {
      try {
        await which('node');
        await which('npm');
      } catch (error) {
        throw new Error('Node.js and npm are required for this stack. Please install them and try again.');
      }
    }

    // Check for Python if needed
    if (this.isPythonProject(stackConfig)) {
      try {
        await which('python');
      } catch (error) {
        throw new Error('Python is required for this stack. Please install Python and try again.');
      }
    }

    logger.success('All prerequisites met');
  }

  async createProjectDirectory(projectName) {
    logger.step(`Creating project directory: ${projectName}`);
    
    const projectPath = path.resolve(process.cwd(), projectName);
    await fs.ensureDir(projectPath);
    
    logger.success(`Created directory: ${projectPath}`);
    return projectPath;
  }

  async cloneTemplate(projectPath, stackConfig) {
    logger.step('Setting up template...');

    const spinner = ora('Setting up template...').start();

    try {
      // Check if it's a local template or remote repository
      if (stackConfig.template.startsWith('./') || stackConfig.template.startsWith('../')) {
        // Local template
        const templatePath = path.resolve(process.cwd(), stackConfig.template);
        
        if (!fs.existsSync(templatePath)) {
          throw new Error(`Local template not found: ${templatePath}`);
        }

        // Copy template files to project root
        const sourcePath = path.join(templatePath, stackConfig.templatePath);
        
        if (fs.existsSync(sourcePath)) {
          const files = await fs.readdir(sourcePath);
          for (const file of files) {
            const srcPath = path.join(sourcePath, file);
            const destPath = path.join(projectPath, file);
            await fs.copy(srcPath, destPath);
          }
        } else {
          // If templatePath is ".", copy the entire template directory
          const files = await fs.readdir(templatePath);
          for (const file of files) {
            const srcPath = path.join(templatePath, file);
            const destPath = path.join(projectPath, file);
            await fs.copy(srcPath, destPath);
          }
        }
      } else {
        // Remote repository - clone using git
        await execa('git', ['clone', stackConfig.template, 'temp-template'], {
          cwd: projectPath
        });

        // Move template files to project root
        const templatePath = path.join(projectPath, 'temp-template', stackConfig.templatePath);
        
        if (fs.existsSync(templatePath)) {
          const files = await fs.readdir(templatePath);
          for (const file of files) {
            const srcPath = path.join(templatePath, file);
            const destPath = path.join(projectPath, file);
            await fs.move(srcPath, destPath);
          }
        }

        // Clean up
        await fs.remove(path.join(projectPath, 'temp-template'));
      }

      spinner.succeed('Template setup successfully');
    } catch (error) {
      spinner.fail('Failed to setup template');
      throw new Error(`Template setup failed: ${error.message}`);
    }
  }

  async initializeGit(projectPath) {
    logger.step('Initializing Git repository...');

    try {
      // Initialize git
      await execa('git', ['init'], { cwd: projectPath });

      // Add all files
      await execa('git', ['add', '.'], { cwd: projectPath });

      // Create initial commit
      await execa('git', ['commit', '-m', 'Initial commit from quickstart'], { cwd: projectPath });

      logger.success('Git repository initialized');
    } catch (error) {
      logger.warning(`Git initialization failed: ${error.message}`);
      // Don't throw error, as this is not critical
    }
  }

  async installDependencies(projectPath, stackConfig, options = {}) {
    logger.step('Installing dependencies...');

    for (const setupCommand of stackConfig.setupCommands) {
      // Check platform-specific commands
      if (setupCommand.platform && setupCommand.platform !== process.platform) {
        continue;
      }

      logger.progress(setupCommand.description);

      const spinner = ora(setupCommand.description).start();

      try {
        // Parse command and arguments
        const [command, ...args] = setupCommand.command.split(' ');

        // Handle package manager preference
        let finalCommand = command;
        let finalArgs = args;

        if (command === 'npm' && options.packageManager) {
          finalCommand = options.packageManager;
          finalArgs = args;
        }

        // Execute command
        await execa(finalCommand, finalArgs, { 
          cwd: projectPath,
          stdio: 'pipe'
        });

        spinner.succeed(setupCommand.description);
      } catch (error) {
        spinner.fail(`${setupCommand.description} failed`);
        logger.warning(`Command failed: ${setupCommand.command}`);
        logger.debug(`Error: ${error.message}`);
        // Continue with other commands even if one fails
      }
    }

    logger.success('Dependencies installation completed');
  }

  isNodeProject(stackConfig) {
    return stackConfig.setupCommands.some(cmd => 
      cmd.command.includes('npm') || cmd.command.includes('yarn') || cmd.command.includes('pnpm')
    );
  }

  isPythonProject(stackConfig) {
    return stackConfig.setupCommands.some(cmd => 
      cmd.command.includes('python') || cmd.command.includes('pip') || cmd.command.includes('venv')
    );
  }

  showSuccessMessage(projectName, projectPath, stackConfig) {
    logger.newline();
    logger.success(`Project '${projectName}' created successfully!`);
    logger.directory(`Directory: ${projectPath}`);
    logger.newline();

    // Show start commands
    if (stackConfig.startCommand) {
      logger.rocket('To start the development server:');
      
      const commands = stackConfig.startCommand.split(' | ');
      commands.forEach((command, index) => {
        if (command.trim()) {
          logger.command(`   ${command.trim()}`);
        }
      });
    }

    logger.newline();
    logger.info('Happy coding! 🎉');
  }

  // Helper method to check if a command exists
  async commandExists(command) {
    try {
      await which(command);
      return true;
    } catch (error) {
      return false;
    }
  }

  // Helper method to get project structure info
  getProjectStructure(stackConfig) {
    const structure = {
      type: stackConfig.type,
      directories: [],
      files: []
    };

    switch (stackConfig.type) {
      case 'frontend':
        structure.directories = ['src', 'public'];
        structure.files = ['package.json', 'index.html', 'vite.config.js'];
        break;
      case 'backend':
        if (this.isNodeProject(stackConfig)) {
          structure.directories = ['src', 'routes'];
          structure.files = ['package.json', 'server.js'];
        } else if (this.isPythonProject(stackConfig)) {
          structure.directories = ['app', 'templates', 'static'];
          structure.files = ['requirements.txt', 'app.py'];
        }
        break;
      case 'monolith':
        structure.directories = ['frontend', 'backend'];
        structure.files = ['README.md', 'package.json'];
        break;
      case 'microservice':
        structure.directories = ['frontend', 'backend-auth', 'backend-api'];
        structure.files = ['README.md', 'docker-compose.yml'];
        break;
    }

    return structure;
  }
}

module.exports = Generator;
