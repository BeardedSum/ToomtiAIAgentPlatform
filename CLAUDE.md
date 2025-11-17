# CLAUDE.md - ToomtiAI Agent Platform

## Project Overview

**ToomtiAI Agent Platform** is an AI-powered agent platform designed to enable intelligent, autonomous agents to perform complex tasks. This document serves as a comprehensive guide for AI assistants (like Claude) working on this codebase.

---

## Repository Information

- **Repository**: BeardedSum/ToomtiAIAgentPlatform
- **Current Status**: Initial setup phase
- **Primary Language**: TBD (Expected: TypeScript/Python)
- **Platform**: Cross-platform (Linux/macOS/Windows)

---

## Codebase Structure

### Recommended Directory Layout

```
ToomtiAIAgentPlatform/
├── .git/                    # Git version control
├── .github/                 # GitHub workflows and configurations
│   ├── workflows/          # CI/CD pipelines
│   └── ISSUE_TEMPLATE/     # Issue templates
├── src/                    # Source code
│   ├── agents/            # Agent implementations
│   ├── core/              # Core platform functionality
│   ├── integrations/      # Third-party integrations
│   ├── utils/             # Utility functions
│   └── types/             # Type definitions
├── tests/                  # Test suites
│   ├── unit/              # Unit tests
│   ├── integration/       # Integration tests
│   └── e2e/               # End-to-end tests
├── docs/                   # Documentation
│   ├── api/               # API documentation
│   ├── guides/            # User guides
│   └── architecture/      # Architecture diagrams
├── config/                 # Configuration files
├── scripts/                # Build and deployment scripts
├── examples/               # Example implementations
├── .gitignore             # Git ignore patterns
├── README.md              # Project overview
├── CLAUDE.md              # This file - AI assistant guide
├── CONTRIBUTING.md        # Contribution guidelines
├── LICENSE                # License information
└── package.json           # Project dependencies (if Node.js)
```

---

## Development Workflows

### Branch Strategy

- **Main Branch**: `main` or `master` - Production-ready code
- **Development Branch**: `develop` - Integration branch
- **Feature Branches**: `claude/feature-name-session-id` - Feature development
- **Bugfix Branches**: `bugfix/description` - Bug fixes
- **Hotfix Branches**: `hotfix/description` - Critical production fixes

### Current Working Branch

All development should occur on: `claude/claude-md-mi3i5ntue1erzkkl-01J5yQGZAHEs1duCP78F7U1p`

### Git Commit Conventions

Follow Conventional Commits specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements

**Example:**
```
feat(agents): add natural language processing agent

Implemented NLP agent with sentiment analysis and entity recognition
capabilities using transformer models.

Closes #123
```

### Pull Request Workflow

1. Create feature branch from `develop`
2. Implement changes with clear commits
3. Write/update tests
4. Update documentation
5. Push to remote: `git push -u origin <branch-name>`
6. Create PR with detailed description
7. Address review feedback
8. Merge after approval

---

## Key Conventions for AI Assistants

### Code Quality Standards

1. **Type Safety**
   - Use strict typing (TypeScript strict mode or Python type hints)
   - Avoid `any` types unless absolutely necessary
   - Document complex type structures

2. **Error Handling**
   - Always handle errors gracefully
   - Provide meaningful error messages
   - Log errors appropriately
   - Never expose sensitive information in error messages

3. **Security**
   - Never commit secrets, API keys, or credentials
   - Use environment variables for configuration
   - Validate and sanitize all inputs
   - Follow OWASP Top 10 security practices
   - Prevent: SQL injection, XSS, CSRF, command injection

4. **Testing**
   - Write unit tests for new functionality
   - Maintain minimum 80% code coverage
   - Include edge cases and error scenarios
   - Use descriptive test names

5. **Documentation**
   - Document all public APIs
   - Include inline comments for complex logic
   - Update README for major changes
   - Maintain API documentation

### Code Style

- **Formatting**: Use project's linter/formatter (ESLint, Prettier, Black, etc.)
- **Naming Conventions**:
  - Variables/Functions: `camelCase` (JS/TS) or `snake_case` (Python)
  - Classes: `PascalCase`
  - Constants: `UPPER_SNAKE_CASE`
  - Private members: prefix with `_` or `#`
- **File Structure**: One primary export per file when possible
- **Imports**: Organize logically (stdlib, third-party, local)

### AI Agent Development Patterns

1. **Agent Architecture**
   ```
   Agent
   ├── Perception Layer    # Input processing
   ├── Reasoning Layer     # Decision making
   ├── Action Layer        # Task execution
   └── Memory Layer        # State management
   ```

2. **Agent Lifecycle**
   - Initialize: Setup agent with configuration
   - Perceive: Process inputs and environment
   - Reason: Make decisions based on goals
   - Act: Execute actions
   - Learn: Update knowledge/memory
   - Terminate: Cleanup and persist state

3. **Communication Patterns**
   - Use async/await for I/O operations
   - Implement proper message queuing
   - Handle timeouts and retries
   - Support event-driven architectures

### Performance Considerations

- Optimize for latency in agent responses
- Implement caching where appropriate
- Use lazy loading for large resources
- Monitor and log performance metrics
- Profile code for bottlenecks

---

## Technology Stack

### Recommended Technologies

**Backend:**
- Node.js/TypeScript or Python 3.10+
- FastAPI or Express.js
- PostgreSQL or MongoDB
- Redis for caching
- RabbitMQ or Kafka for message queuing

**AI/ML:**
- OpenAI API, Anthropic Claude API
- Langchain or LlamaIndex
- Vector databases (Pinecone, Weaviate, Chroma)
- Hugging Face Transformers

**DevOps:**
- Docker for containerization
- Kubernetes for orchestration
- GitHub Actions for CI/CD
- Prometheus & Grafana for monitoring

---

## Environment Setup

### Prerequisites

```bash
# Node.js (if applicable)
node --version  # v18+ recommended

# Python (if applicable)
python --version  # 3.10+ recommended

# Docker
docker --version

# Git
git --version
```

### Installation Steps

```bash
# Clone repository
git clone <repository-url>
cd ToomtiAIAgentPlatform

# Install dependencies
npm install  # or pip install -r requirements.txt

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration

# Run tests
npm test  # or pytest

# Start development server
npm run dev  # or python main.py
```

### Environment Variables

```env
# API Keys (never commit actual values)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# Database
DATABASE_URL=postgresql://localhost:5432/toomti
REDIS_URL=redis://localhost:6379

# Application
NODE_ENV=development
PORT=3000
LOG_LEVEL=debug

# Feature Flags
ENABLE_TELEMETRY=true
ENABLE_CACHE=true
```

---

## Testing Strategy

### Test Levels

1. **Unit Tests**
   - Test individual functions/methods
   - Mock external dependencies
   - Fast execution (<100ms per test)

2. **Integration Tests**
   - Test component interactions
   - Use test databases/services
   - Verify data flow

3. **End-to-End Tests**
   - Test complete user workflows
   - Run against staging environment
   - Validate system behavior

### Running Tests

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- agents.test.ts

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

---

## Debugging Guidelines

### Logging

- Use structured logging (JSON format)
- Include correlation IDs for tracing
- Log at appropriate levels (debug, info, warn, error)
- Never log sensitive data

### Common Issues

1. **Module not found**: Check dependencies are installed
2. **Type errors**: Ensure types are properly imported
3. **API failures**: Verify API keys and network connectivity
4. **Test failures**: Check for race conditions and flaky tests

---

## Deployment

### Deployment Checklist

- [ ] All tests passing
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Monitoring and alerts configured
- [ ] Rollback plan prepared

### Deployment Commands

```bash
# Build for production
npm run build

# Run production server
npm start

# Docker deployment
docker build -t toomti-agent-platform .
docker run -p 3000:3000 toomti-agent-platform
```

---

## API Design Principles

### RESTful Endpoints

```
GET    /api/agents              # List all agents
GET    /api/agents/:id          # Get specific agent
POST   /api/agents              # Create new agent
PUT    /api/agents/:id          # Update agent
DELETE /api/agents/:id          # Delete agent
POST   /api/agents/:id/execute  # Execute agent task
```

### Request/Response Format

```typescript
// Request
{
  "agent_type": "nlp_processor",
  "config": {
    "model": "gpt-4",
    "temperature": 0.7
  },
  "input": "Analyze this text..."
}

// Response
{
  "status": "success",
  "data": {
    "result": "...",
    "metadata": {
      "execution_time": 1.23,
      "tokens_used": 150
    }
  }
}

// Error Response
{
  "status": "error",
  "error": {
    "code": "INVALID_INPUT",
    "message": "Agent configuration is invalid",
    "details": {...}
  }
}
```

---

## AI Assistant Specific Guidelines

### When Making Changes

1. **Read Before Edit**: Always read files before modifying
2. **Understand Context**: Review related files and dependencies
3. **Test Changes**: Write tests for new functionality
4. **Document Decisions**: Explain complex logic in comments
5. **Commit Atomically**: Make focused, single-purpose commits

### Communication

- Be concise and technical
- Explain reasoning for architectural decisions
- Ask for clarification when requirements are ambiguous
- Provide progress updates for long-running tasks

### Tool Usage

- Use specialized tools (Read, Edit, Write) over bash commands
- Prefer parallel tool execution when possible
- Use Task tool for complex multi-step operations
- Leverage TodoWrite for tracking progress

### Code Generation

- Follow existing patterns in the codebase
- Prioritize readability and maintainability
- Consider edge cases and error scenarios
- Optimize for performance when necessary
- Write self-documenting code

---

## Security Best Practices

### Input Validation

```typescript
// Always validate and sanitize inputs
function processUserInput(input: string): string {
  // Validate
  if (!input || input.length > MAX_LENGTH) {
    throw new ValidationError('Invalid input');
  }

  // Sanitize
  return sanitize(input);
}
```

### Secrets Management

- Use environment variables for secrets
- Never log sensitive information
- Implement proper access controls
- Rotate credentials regularly

### Dependency Security

```bash
# Audit dependencies regularly
npm audit
npm audit fix

# Keep dependencies updated
npm update
```

---

## Performance Optimization

### Caching Strategy

- Cache API responses when appropriate
- Use Redis for distributed caching
- Implement cache invalidation logic
- Monitor cache hit rates

### Database Optimization

- Use indexes for frequently queried fields
- Implement connection pooling
- Optimize slow queries
- Use pagination for large datasets

### Async Processing

- Use message queues for long-running tasks
- Implement job retry logic
- Monitor queue depth
- Handle failures gracefully

---

## Monitoring and Observability

### Metrics to Track

- Request latency (p50, p95, p99)
- Error rates
- API usage and quotas
- Agent execution times
- Resource utilization (CPU, memory)

### Logging Strategy

```typescript
logger.info('Agent execution started', {
  agentId: '123',
  type: 'nlp_processor',
  correlationId: 'abc-def-ghi'
});
```

### Alerting

- Set up alerts for critical errors
- Monitor API rate limits
- Track system health metrics
- Alert on anomalies

---

## Contributing Guidelines

### Before Starting Work

1. Check existing issues and PRs
2. Discuss major changes in issues first
3. Fork repository and create feature branch
4. Keep changes focused and atomic

### Code Review Process

- All changes require peer review
- Address feedback promptly
- Ensure CI/CD passes
- Update documentation as needed

### Quality Gates

- [ ] Code follows style guidelines
- [ ] Tests are passing (>80% coverage)
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance impact assessed

---

## Resources

### Documentation

- [Architecture Docs](./docs/architecture/)
- [API Reference](./docs/api/)
- [User Guides](./docs/guides/)

### External Resources

- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs)
- [Langchain Docs](https://docs.langchain.com/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)

---

## FAQ

### How do I add a new agent type?

1. Create agent class in `src/agents/`
2. Implement required interfaces
3. Add tests in `tests/agents/`
4. Register agent in agent factory
5. Update documentation

### How do I debug agent execution?

1. Enable debug logging: `LOG_LEVEL=debug`
2. Check agent logs in console/files
3. Use breakpoints in development
4. Review execution traces

### What's the deployment process?

1. Merge to `develop` branch
2. CI/CD runs tests and builds
3. Deploy to staging environment
4. Run smoke tests
5. Promote to production

---

## Changelog

### Version History

- **Initial Setup** (2025-11-17): Repository created, CLAUDE.md established

---

## Contact

For questions or support:
- Create an issue in GitHub
- Review existing documentation
- Check FAQ section above

---

**Last Updated**: 2025-11-17
**Maintained By**: ToomtiAI Team
**For AI Assistants**: This document should be your first reference when working on this codebase. Follow the conventions and workflows outlined here to ensure consistency and quality.
