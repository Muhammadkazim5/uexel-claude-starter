# /review — Code Review

Reviews changed files and reports issues by severity.

## Usage
```
/review                  # Review last commit
/review frontend         # Review frontend only
/review backend          # Review backend only
/review src/modules/     # Review a specific path
```

## Claude Will Check

- **Bugs**: null checks, unhandled errors, edge cases
- **TypeScript**: no `any`, types are correct
- **Security**: input validation, no hardcoded secrets, auth guards present
- **Performance**: N+1 queries, unnecessary re-renders
- **Standards**: approved libraries only, correct folder structure, response shape

## Output Format

```
## Code Review

### filename.ts
🔴 Critical — description (line X)
🟡 Warning  — description
🟢 Suggestion — description

### Summary
Critical: X | Warnings: X | Clean files: X
```
