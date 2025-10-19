const chalk = require('chalk');

class Logger {
  constructor() {
    this.isVerbose = false;
  }

  setVerbose(verbose) {
    this.isVerbose = verbose;
  }

  // Success messages
  success(message) {
    console.log(chalk.green('✅'), message);
  }

  // Error messages
  error(message) {
    console.log(chalk.red('❌'), message);
  }

  // Warning messages
  warning(message) {
    console.log(chalk.yellow('⚠️'), message);
  }

  // Info messages
  info(message) {
    console.log(chalk.blue('ℹ️'), message);
  }

  // Progress messages
  progress(message) {
    console.log(chalk.cyan('🔄'), message);
  }

  // Step messages
  step(message) {
    console.log(chalk.magenta('📋'), message);
  }

  // Directory messages
  directory(message) {
    console.log(chalk.gray('📁'), message);
  }

  // Command messages
  command(message) {
    console.log(chalk.gray('💻'), message);
  }

  // Rocket messages (for start commands)
  rocket(message) {
    console.log(chalk.green('🚀'), message);
  }

  // Regular log (with optional verbose check)
  log(message, force = false) {
    if (force || this.isVerbose) {
      console.log(message);
    }
  }

  // Debug messages (only in verbose mode)
  debug(message) {
    if (this.isVerbose) {
      console.log(chalk.gray('🐛'), message);
    }
  }

  // Clear console
  clear() {
    console.clear();
  }

  // New line
  newline() {
    console.log();
  }

  // Header with styling
  header(message) {
    console.log();
    console.log(chalk.bold.cyan('='.repeat(60)));
    console.log(chalk.bold.cyan(message));
    console.log(chalk.bold.cyan('='.repeat(60)));
    console.log();
  }

  // Subheader
  subheader(message) {
    console.log();
    console.log(chalk.bold.white(message));
    console.log(chalk.gray('-'.repeat(message.length)));
  }

  // List item
  listItem(message, indent = 0) {
    const spaces = '  '.repeat(indent);
    console.log(`${spaces}• ${message}`);
  }

  // Code block
  codeBlock(message, language = '') {
    console.log();
    console.log(chalk.gray('```' + language));
    console.log(message);
    console.log(chalk.gray('```'));
    console.log();
  }
}

module.exports = new Logger();
