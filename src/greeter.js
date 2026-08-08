export function welcome(name = "GitHub") {
  const cleanedName = String(name).trim() || "GitHub";
  return `Hello, ${cleanedName}! The GitHub workflow is running through MCP.`;
}

if (process.argv[1]?.endsWith("greeter.js")) {
  console.log(welcome(process.argv[2]));
}
