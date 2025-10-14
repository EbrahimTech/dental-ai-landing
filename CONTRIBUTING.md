# Contributing to DentSet AI

Thank you for your interest in contributing to DentSet AI! We welcome contributions from the dental community and developers worldwide.

## 🤝 How to Contribute

### 🐛 Bug Reports
- Use the GitHub issue tracker
- Provide detailed reproduction steps
- Include screenshots and error messages
- Specify your environment (browser, OS, etc.)

### ✨ Feature Requests
- Describe the feature in detail
- Explain the use case and benefits
- Consider the impact on existing users
- Provide mockups or examples if possible

### 🔧 Code Contributions
- Fork the repository
- Create a feature branch
- Make your changes
- Add tests if applicable
- Submit a pull request

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Installation
```bash
# Clone the repository
git clone https://github.com/dentset-ai/dental-ai-landing.git
cd dental-ai-landing

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Development Scripts
```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

## 📋 Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type when possible
- Use strict type checking

### React/Next.js
- Use functional components with hooks
- Follow Next.js best practices
- Implement proper error boundaries
- Use proper key props for lists

### Styling
- Use Tailwind CSS utility classes
- Follow the design system
- Maintain responsive design
- Use semantic HTML elements

### Code Quality
- Write clean, readable code
- Add comments for complex logic
- Follow naming conventions
- Keep functions small and focused

## 🎨 Design Guidelines

### Color System
- Use the defined color palette
- Maintain proper contrast ratios
- Follow accessibility guidelines
- Test with colorblind users

### Typography
- Use the defined font hierarchy
- Maintain consistent spacing
- Ensure readability
- Support RTL languages

### Components
- Follow the component library
- Maintain consistency
- Add proper documentation
- Include accessibility features

## 🌍 Internationalization

### Adding New Languages
1. Create language file in `lib/i18n/`
2. Add locale to `next.config.js`
3. Update navigation and routing
4. Test RTL support if applicable

### Translation Guidelines
- Use professional medical terminology
- Maintain cultural sensitivity
- Test with native speakers
- Keep translations consistent

## 🧪 Testing

### Unit Tests
- Write tests for utility functions
- Test component behavior
- Mock external dependencies
- Maintain good test coverage

### Integration Tests
- Test API integrations
- Test user workflows
- Test error scenarios
- Test performance

### E2E Tests
- Test critical user paths
- Test cross-browser compatibility
- Test mobile responsiveness
- Test accessibility

## 📚 Documentation

### Code Documentation
- Document complex functions
- Add JSDoc comments
- Update README files
- Maintain changelog

### User Documentation
- Write clear user guides
- Add screenshots and examples
- Keep documentation up to date
- Provide troubleshooting guides

## 🔒 Security

### Security Guidelines
- Never commit sensitive data
- Use environment variables
- Validate all inputs
- Follow OWASP guidelines

### Reporting Security Issues
- Email security@dentset.ai
- Do not use public issue tracker
- Provide detailed information
- Allow time for response

## 📝 Pull Request Process

### Before Submitting
1. Ensure all tests pass
2. Run linting and type checking
3. Update documentation
4. Test your changes thoroughly

### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
```

### Review Process
1. Automated checks must pass
2. Code review by maintainers
3. Testing in staging environment
4. Approval and merge

## 🏆 Recognition

### Contributors
- All contributors are recognized
- Added to contributors list
- Mentioned in release notes
- Invited to community events

### Special Recognition
- Major feature contributors
- Security vulnerability reporters
- Documentation improvements
- Community support

## 📞 Support

### Getting Help
- GitHub Discussions
- Discord community
- Email support
- Documentation

### Community Guidelines
- Be respectful and inclusive
- Help others learn
- Share knowledge
- Follow code of conduct

## 📄 License

By contributing to DentSet AI, you agree that your contributions will be licensed under the same license as the project.

## 🎯 Roadmap

### Current Priorities
- Performance optimization
- Accessibility improvements
- Mobile experience enhancement
- New language support

### Future Features
- Advanced AI customization
- Multi-tenant support
- Advanced analytics
- Mobile app integration

---

**Thank you for contributing to DentSet AI! Together, we're transforming dental practices worldwide. 🦷✨**

