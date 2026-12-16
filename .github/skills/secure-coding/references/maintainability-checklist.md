# Maintainability Checklist

Code is read far more often than it is written. Optimise for the next engineer.

## Structure
- Small, cohesive functions and modules with a single responsibility.
- Clear, intention-revealing names for variables, functions, and types.
- Depend on abstractions at real seams; do not over-abstract prematurely.
- Remove duplication, but tolerate a little repetition over a bad abstraction.

## Tests
- Add or update tests for every behaviour change.
- Keep tests fast, deterministic, and independent; no reliance on the network
  unless the test is explicitly an integration test.
- Test the boundary and error paths, not just the happy path.

## Change management
- Keep diffs scoped and reviewable; do not mix refactoring with behaviour change.
- For schema changes, add a migration and preserve backward compatibility.
- For API changes, prefer additive changes; document breaking ones.
- Do not silently change public behaviour.

## Clarity in the code
- Prefer readable over clever.
- Comments explain *why* (and stay accurate); the code explains *what*.
- Follow the surrounding style, naming, and formatting conventions.
- Use types and docstrings where the project already does.

## Definition of done
- Behaviour works and is tested.
- Lint / type / security checks pass (or the gap is stated).
- Docs updated (README, ADRs, runbooks) where relevant.
- The change is one a reviewer can understand quickly.
