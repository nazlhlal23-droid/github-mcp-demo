export function welcome(name = "GitHub") {
  const cleanedName = String(name).trim() || "GitHub";
  return `Merhaba, ${cleanedName}! MCP ile GitHub iş akışı çalışıyor.`;
}

if (process.argv[1]?.endsWith("greeter.js")) {
  console.log(welcome(process.argv[2]));
}
