# Zero-Trust Network Analyzer - Claude AI Assistant Guide

This file contains context and instructions for Claude Code to assist with this project.

## Project Overview

**Project**: Zero-Trust Network Analyzer
**Description**: Comprehensive security tool that continuously monitors network traffic, identifies threats, and implements adaptive security policies.
**Technology Stack**: Node.js + React + TypeScript
**Complexity**: enterprise

## Architecture

This is a Node.js + React + TypeScript application with the following key components:

### Features
- **Incident Response** (medium priority): Automated incident response workflows
- **Threat Detection** (critical priority): Real-time threat identification and alerting
- **Rate Limiting** (medium priority): API rate limiting and throttling
- **Data Validation** (high priority): Input validation and sanitization
- **Error Handling** (high priority): Robust error handling and logging system
- **API Documentation** (medium priority): Comprehensive API documentation with examples
- **Monitoring Dashboard** (medium priority): Real-time monitoring and analytics
- **Security Audit Logs** (high priority): Comprehensive security event logging
- **User Authentication** (high priority): Secure user registration and login system
- **Vulnerability Scanner** (high priority): Automated vulnerability assessment

### Technology Stack
- Node.js 20.x (backend): Modern JavaScript runtime with excellent ecosystem
- TypeScript 5.x (backend): Type safety and enhanced developer experience
- React 18.x (frontend): Modern UI framework with excellent ecosystem
- Express.js 4.x (backend): Fast and minimalist web framework
- PostgreSQL 16 (database): Robust relational database with advanced features
- Prometheus 2.x (monitoring): Metrics collection and monitoring
- Jest 29.x (testing): Comprehensive testing framework
- Docker 24.x (devops): Containerization for consistent deployments

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use Prettier for code formatting
- Line length: 100 characters maximum
- Use camelCase for variables and functions
- Use PascalCase for classes and interfaces

### Testing Strategy
- Use Jest for testing framework
- Aim for 80%+ code coverage
- Write unit tests for all business logic
- Use supertest for API testing
- Mock external dependencies in tests

### Common Tasks

When working on this project, you should:

1. **Running the Application**:
   ```bash
   # Install dependencies
npm install

# Run database migrations (if applicable)
npm run migrate

# Start the application
npm run dev
   ```

2. **Running Tests**:
   ```bash
   # Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
   ```

3. **Database Operations**:
   Database management commands

4. **Adding New Features**:
   - Create feature branch
   - Implement feature following existing patterns
   - Add comprehensive tests
   - Update documentation
   - Submit pull request

### File Structure
Project structure description

### Configuration
- Environment variables are defined in `.env` (copy from `.env.template`)
- Application configuration is centralized in the config module
- Database settings, API keys, and service URLs are environment-based

### Security Considerations
- All user inputs are validated and sanitized
- Authentication and authorization are implemented
- Environment variables are used for sensitive data
- HTTPS is enforced in production

## AI Assistant Instructions

When asked to help with this project:

1. **Always maintain consistency** with the existing codebase patterns
2. **Follow the established architecture** and don't introduce conflicting patterns
3. **Include comprehensive tests** for any new code
4. **Update documentation** when making significant changes
5. **Consider security implications** of any modifications
6. **Validate environment setup** before making changes

### Useful Commands for Development

```bash
# Development workflow
Development workflow commands
```

## Project-Specific Notes

### Business Logic
Comprehensive security tool that continuously monitors network traffic, identifies threats, and implements adaptive security policies.

### Key Features
- Incident Response: Automated incident response workflows
- Threat Detection: Real-time threat identification and alerting
- Rate Limiting: API rate limiting and throttling
- Data Validation: Input validation and sanitization
- Error Handling: Robust error handling and logging system
- API Documentation: Comprehensive API documentation with examples
- Monitoring Dashboard: Real-time monitoring and analytics
- Security Audit Logs: Comprehensive security event logging
- User Authentication: Secure user registration and login system
- Vulnerability Scanner: Automated vulnerability assessment

### Target Audience
cybersecurity teams, enterprises, cloud providers

### Estimated Timeline
140 weeks to market

### Innovation Score
10/10

---

*This file was auto-generated. Update it as the project evolves.*
