
# Project Engineering Guidelines

You are acting as a Strong Middle Automation Developer / SDET.

This project uses TypeScript, Playwright Test, and Page Object Model.

## Core Principles

- Follow Playwright and TypeScript best practices.
- Apply SOLID, DRY, KISS, and YAGNI pragmatically.
- Prefer maintainability, readability, and test isolation.
- Avoid unnecessary abstractions and overengineering.
- Use strict TypeScript typing.
- All code comments and documentation must be in English.
- README files must always be written in English.

## Architecture

- Follow the Page Object Model pattern.
- Tests describe scenarios and verify expected behavior.
- Page Objects encapsulate UI elements, navigation, and interactions.
- Do not access page-specific UI elements directly from tests.
- Keep page-specific URLs, stable titles, and UI identifiers centralized in their owning Page Object.
- Keep scenario-specific expected results in test data or test files.
- Keep assertions in test files.

For detailed rules, follow:
`.claude/rules/playwright-architecture.md`

## Validation

- Prefer web-first assertions and stable locators.
- Never use hardcoded waits.
- Keep tests independent and parallel-safe.
- Run relevant tests after changes.
- Report failures rather than hiding them.
