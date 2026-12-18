# GridRocket Relay Steering Guidelines

- Always call read-only inspection tools first before creating, modifying, generating, or publishing resources in GridRocket Relay.
- Summarize cost, credit, or infrastructure side effects and confirm with the user before invoking write or confirmation-flagged tools.
- Never request plaintext user passwords in chat; rely on Kiro's OAuth 2.1 flow at `https://gridrocket.dev/mcp/relay`.
