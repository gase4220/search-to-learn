# Contributing to Cloudflare Fullstack Template

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## 🚀 Getting Started

1. **Fork the repository**

   ```bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/your-username/cloudflare-fullstack-template.git
   cd cloudflare-fullstack-template
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Create a branch**
   ```bash
   git checkout -b xxx/feat-xxx
   ```

## 📝 Development Workflow

1. **Make your changes**
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation as needed

2. **Run checks locally**

   ```bash
   bun lint          # Check code style
   bun typecheck     # Type check
   bun build         # Build all apps
   ```

3. **Commit your changes**

   ```bash
   git commit -m "feat: add your feature description"
   ```

   We follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding or updating tests
   - `chore:` - Maintenance tasks

4. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

5. **Open a Pull Request**
   - Create a PR from your fork to the main repository
   - Provide a clear description of your changes
   - Reference any related issues

## ✅ Pull Request Guidelines

- **Keep PRs focused**: One feature or fix per PR
- **Write clear descriptions**: Explain what and why
- **Update documentation**: If you change functionality, update README/SETUP.md
- **Ensure CI passes**: All checks must pass before merge

## 🎨 Code Style

- **TypeScript**: Use TypeScript for all new code
- **Formatting**: We use Prettier (run `bun format`)
- **Linting**: Follow ESLint rules
- **Naming**: Use clear, descriptive names

## 🧪 Testing

- Test your changes locally before submitting
- Ensure all existing tests pass
- Add tests for new features when applicable

## 📚 Documentation

- Update README.md if you add new features
- Update SETUP.md if setup process changes
- Add code comments for complex logic

## 🤝 Code Review

- Be respectful and constructive
- Address review comments promptly
- Ask questions if something is unclear

## 🐛 Reporting Issues

If you find a bug or have a suggestion:

1. Check if the issue already exists
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
