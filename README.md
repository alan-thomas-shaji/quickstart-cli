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

### Option 1: Clone and Use Locally (Recommended)
```bash
git clone https://github.com/alan-thomas-shaji/quickstart-cli.git
cd quickstart-cli
npm install
```

### Option 2: Install Globally from Local Directory
```bash
# After cloning the repository
npm install -g .
```

### Option 3: Use npx with Local Path
```bash
# After cloning the repository
npx . my-project --stack react
```

## Usage

### Quick Command Mode
```bash
# Create a React project
node index.js my-react-app --stack react

# Create a Vue project
node index.js my-vue-app --stack vue

# Create an Express backend
node index.js my-api --stack express

# Create a Flask backend
node index.js my-flask-app --stack flask
```

### Interactive Wizard Mode
```bash
# Run without arguments to start the interactive wizard
node index.js
```

### List Available Stacks
```bash
# List all available technology stacks
node index.js list

# Show detailed information about stacks
node index.js stacks

# Show help
node index.js --help
```

### If Installed Globally
```bash
# After running 'npm install -g .'
quickstart my-react-app --stack react
quickstart my-vue-app --stack vue
quickstart list
quickstart --help
```

## Supported Stacks

### Frontend Stacks
- **react** - React with Vite (includes modern React setup with hooks, CSS modules)
- **vue** - Vue 3 with Vite (includes Composition API, modern Vue setup)
- **svelte** - Svelte with Vite (currently uses React template as placeholder)

### Backend Stacks
- **express** - Node.js with Express (includes basic API routes, middleware setup)
- **flask** - Python with Flask (includes virtual environment, basic API routes)

### Monolith Stacks
- **react-express** - React frontend + Express backend (currently uses React template)
- **vue-flask** - Vue frontend + Flask backend (currently uses Vue template)

### Microservice Stacks
- **react-express-pg** - React + Express + PostgreSQL (currently uses React template)

> **Note**: Monolith and microservice stacks are currently using simplified templates. Full monolith/microservice templates with proper frontend+backend structure will be added in future updates.

## Current Templates

### React Template (`templates/react-template/`)
- **Framework**: React 18 with Vite
- **Features**: Modern React setup with hooks, functional components
- **Styling**: CSS modules with modern CSS features
- **Dev Server**: Vite dev server with HMR
- **Files**: `src/App.jsx`, `src/main.jsx`, `vite.config.js`, `package.json`

### Vue Template (`templates/vue-template/`)
- **Framework**: Vue 3 with Vite
- **Features**: Composition API, modern Vue setup
- **Styling**: Scoped CSS with modern CSS features
- **Dev Server**: Vite dev server with HMR
- **Files**: `src/App.vue`, `src/main.js`, `vite.config.js`, `package.json`

### Express Template (`templates/test-template/`)
- **Framework**: Node.js with Express
- **Features**: Basic API routes, middleware setup
- **Dev Server**: Express development server
- **Files**: `index.js`, `package.json`

### Flask Template (`templates/flask-template/`)
- **Framework**: Python with Flask
- **Features**: Virtual environment, basic API routes
- **Dev Server**: Flask development server
- **Files**: `app.py`, `requirements.txt`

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
node index.js my-react-app --stack react
cd my-react-app
npm run dev
```

### Create a Vue Project
```bash
node index.js my-vue-app --stack vue
cd my-vue-app
npm run dev
```

### Create an Express Backend
```bash
node index.js my-api --stack express
cd my-api
npm run dev
```

### Create a Flask Backend
```bash
node index.js my-flask-app --stack flask
cd my-flask-app
# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
# Run the app
python app.py
```

### Create with Interactive Wizard
```bash
node index.js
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

## Troubleshooting

### "Invalid blueprint: `undefined`" Error
This error occurs if you try to use `npx quickstart-cli@latest` because there's already a different `quickstart-cli` package on npm (for Angular projects). 

**Solution**: Use the local version as described in the Installation section above.

### "Python is required" Error
This appears when trying to create Flask projects without Python installed.

**Solution**: Install Python from [python.org](https://python.org/downloads/) and ensure it's in your PATH.

### "Directory already exists" Error
This occurs when trying to create a project in a directory that already exists.

**Solution**: Choose a different project name or remove the existing directory.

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
