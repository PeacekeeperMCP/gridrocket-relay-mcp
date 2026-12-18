# GridRocket Relay Power

Official remote MCP server for GridRocket Relay. Connect AI coding assistants to paired local Windows Delphi or Free Pascal compilers over a remote relay. List paired relays, inspect compiler versions, upload project source archives, trigger builds, inspect diagnostics, and retrieve build artifacts.

## Authentication

Uses native Streamable HTTP (`https://gridrocket.dev/mcp/relay`) with OAuth 2.1 (RFC 9728 + RFC 8414 + DCR + PKCE `S256`). Sign in when Kiro prompts for OAuth authorization.

## Tools

- `list_relays` (Read-only): List paired Windows Delphi / Free Pascal relay hosts connected to your account.
- `compiler_info` (Read-only): Inspect online compiler versions, target platforms, and relay connector status.
- `get_job` (Read-only): Retrieve compile job status, diagnostics, and compiled build artifact links.
- `create_upload` (Write): Create an upload target for a project source archive.
- `compile` (Write (confirm)): Trigger a Delphi or Free Pascal build on a paired local relay connector.
- `cancel_job` (Write): Cancel an in-progress remote compilation job.

## Safety & Support

- Always prefer read-only inspection tools before proposing writes or credit-consuming operations.
- Privacy Policy: https://gridrocket.dev/privacy
- Terms of Service: https://gridrocket.dev/terms
- Support: `mcp@peacekeeper.com`
