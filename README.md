# QuickStart CLI

A zero-configuration command-line tool that bootstraps full-stack and single-tech projects by automating git repository cloning, dependency installation, and initial setup for popular tech stacks.

## Features

- 🚀 **Zero Configuration**: Get from idea to running codebase in under 30 seconds
- 🎯 **Multiple Project Types**: Frontend, Backend, Monolith, and Microservices
- 🛠️ **Popular Tech Stacks**: React, Vue, Svelte, Express, Flask, and more
- 📦 **Auto Setup**: Automatic git initialization, dependency installation, and project structure
- 🎨 **Interactive Wizard**: Guided setup when you need help choosing
- ⚡ **Fast**: Optimized for speed and efficiency

## Installation

<!-- ### Global Installation
```bash
npm install -g quickstart-cli
``` -->

### Local Usage (without installation)
```bash
npx quickstart-cli@latest
```

## Usage

### Quick Command Mode
```bash
# Create a React project
quickstart my-react-app --stack react

# Create a Vue + Flask monolith
quickstart my-vue-app --stack vue-flask

# Create a microservices project
quickstart my-microservices --stack react-express-pg
```

### Interactive Wizard Mode
```bash
# Run without arguments to start the interactive wizard
quickstart
```

### List Available Stacks
```bash
# List all available technology stacks
quickstart list

# Show detailed information about stacks
quickstart stacks
```

## Supported Stacks

### Frontend Stacks
- **react** - React with Vite
- **vue** - Vue with Vite  
- **svelte** - Svelte with Vite

### Backend Stacks
- **express** - Node.js with Express
- **flask** - Python with Flask

### Monolith Stacks
- **react-express** - React frontend + Express backend
- **vue-flask** - Vue frontend + Flask backend

### Microservice Stacks
- **react-express-pg** - React + Express Auth + Express API + PostgreSQL

## Project Structure

After running quickstart, you'll get a fully configured project with:

- ✅ Git repository initialized
- ✅ Dependencies installed
- ✅ Basic project structure
- ✅ Ready-to-run development servers
- ✅ Initial commit created

## Examples

### Create a React Project
```bash
quickstart my-react-app --stack react
cd my-react-app
npm run dev
```

### Create a Full-Stack Monolith
```bash
quickstart my-fullstack-app --stack react-express
cd my-fullstack-app
# Start frontend
cd frontend && npm run dev
# Start backend (in another terminal)
cd backend && npm run dev
```

### Create with Interactive Wizard
```bash
quickstart
# Follow the prompts to select your project type and stack
```

## Requirements

- Node.js 14+ (for the CLI tool)
- Git (for repository cloning)
- npm/yarn/pnpm (for Node.js projects)
- Python 3.7+ (for Python projects)

## Error Handling

The CLI provides helpful error messages and suggestions:

- Missing dependencies (Git, Node.js, Python)
- Invalid project names
- Network issues during template cloning
- Command execution failures

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add your stack configuration to `lib/config/stacks.json`
4. Test your changes
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

- 📖 Documentation: [GitHub Wiki](https://github.com/alan-thomas-shaji/quickstart-cli/) P.S This does not exist anymore just me being a visionary XD
- 🐛 Issues: [GitHub Issues](https://github.com/alan-thomas-shaji/quickstart-cli/issues)
<!-- - 💬 Discussions: [GitHub Discussions](https://github.com/alan-thomas-shaji/quickstart-cli/discussions) -->
