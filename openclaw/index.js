// The hosted MCP server is declared statically in openclaw.plugin.json.
// OpenClaw requires a native code-plugin package to declare an entrypoint, so this entry registers nothing.
export default {
  id: "gridrocket-relay",
  name: "GridRocket Relay",
  description: "Connect to paired local Windows Delphi or Free Pascal compilers over GridRocket Relay to check versions, upload archives, build, and fetch artifacts.",
  register() {},
};
