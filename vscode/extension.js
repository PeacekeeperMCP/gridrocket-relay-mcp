'use strict';

const vscode = require('vscode');

const PROVIDER_ID = "gridrocket-relay";
const SERVER_LABEL = "GridRocket Relay";
const SERVER_URL = "https://gridrocket.dev/mcp/relay";
const SERVER_VERSION = "1.0.2";

/**
 * Registers the remote GridRocket Relay MCP server over Streamable HTTP so compatible
 * VS Code chat agents (GitHub Copilot Chat or extensions using vscode.lm.tools)
 * can discover and invoke its tools. Authentication uses VS Code's native
 * OAuth 2.1 (RFC 9728 PRM + RFC 7591 DCR + PKCE S256) flow.
 *
 * Compatible with both Desktop (Node.js) and Web (vscode.dev / github.dev)
 * extension hosts because it has zero Node.js API calls and zero dependencies.
 *
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const didChangeEmitter = new vscode.EventEmitter();
  context.subscriptions.push(didChangeEmitter);

  const provider = {
    onDidChangeMcpServerDefinitions: didChangeEmitter.event,
    provideMcpServerDefinitions() {
      return [
        new vscode.McpHttpServerDefinition(
          SERVER_LABEL,
          vscode.Uri.parse(SERVER_URL),
          {},
          SERVER_VERSION
        ),
      ];
    },
  };

  context.subscriptions.push(
    vscode.lm.registerMcpServerDefinitionProvider(PROVIDER_ID, provider)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
