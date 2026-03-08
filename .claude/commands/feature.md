# /feature — Create a Full-Stack Feature

Creates a complete feature with both backend and frontend in one command.

## Usage
```
/feature user authentication
/feature product management
/feature order tracking
```

## Steps Claude Will Follow

1. **Plan** — break the feature into backend tasks and frontend tasks
2. **Backend first** — use `backend-agent` to create the NestJS module (entity, DTOs, controller, service)
3. **Frontend second** — use `frontend-agent` to create the React feature folder (api, hooks, types, components, page)
4. **Verify integration** — confirm frontend API paths match backend endpoints and response shapes match
5. **Summary** — list all files created and all endpoints added
