// Copilot preToolUse guard for the delivery/security/QA/UI agents.
//
// Reproduces the intent of the OpenCode agent permission rules that Copilot
// cannot express with tool allow-lists alone:
//   * deny reads/edits of real .env files (but allow .env.example and friends)
//   * deny the dangerous shell commands (rm -rf, sudo, force-push, reset --hard,
//     chmod 777, `curl | sh`, `wget | sh`)
//
// Contract (GitHub Copilot command hooks):
//   stdin  : JSON event, e.g. { "toolName": "read", "toolArgs": { "path": "..." } }
//   stdout : JSON decision, { "permissionDecision": "deny"|"ask"|"allow",
//            "permissionDecisionReason": "..." }, or {} for "no decision".
//
// This is a guardrail, not a sandbox. It fails open on malformed input so it can
// never wedge a session; pair it with Copilot's own approvals/sandboxing.

const fs = require("node:fs");

const ENV_ALLOW = /(^|\/)\.env\.(example|sample|template|dist|defaults)$/i;
const ENV_DENY = /(^|\/)\.env(\.|$)/i;

const DANGEROUS_COMMANDS = [
  { re: /(^|\s)rm\s+-[a-z]*r[a-z]*f/i, why: "recursive force delete (rm -rf)" },
  { re: /(^|\s)rm\s+-[a-z]*f[a-z]*r/i, why: "recursive force delete (rm -rf)" },
  { re: /(^|\s)sudo(\s|$)/i, why: "privilege escalation (sudo)" },
  { re: /git\s+push\s+.*--force/i, why: "force push (git push --force)" },
  { re: /git\s+push\s+.*\s-f(\s|$)/i, why: "force push (git push -f)" },
  { re: /git\s+reset\s+--hard/i, why: "hard reset (git reset --hard)" },
  { re: /chmod\s+777/i, why: "world-writable permissions (chmod 777)" },
  { re: /(curl|wget)\b[^\n|]*\|\s*(sh|bash|zsh)\b/i, why: "pipe remote script to shell" },
];

function decide(event) {
  const toolName = String((event && event.toolName) || "").toLowerCase();
  const args = (event && event.toolArgs) || {};

  const isFileTool = /read|edit|write|view|create|patch/.test(toolName);
  const isShellTool =
    /execute|shell|bash|terminal|command|run|powershell/.test(toolName);

  if (isFileTool) {
    const path = String(args.path || args.filePath || args.file || args.target || "");
    if (path && ENV_DENY.test(path) && !ENV_ALLOW.test(path)) {
      return {
        permissionDecision: "deny",
        permissionDecisionReason:
          "Secrets policy: .env files must not be read or edited. Use .env.example.",
      };
    }
  }

  if (isShellTool) {
    const command = String(args.command || args.cmd || "");
    for (const { re, why } of DANGEROUS_COMMANDS) {
      if (re.test(command)) {
        return {
          permissionDecision: "deny",
          permissionDecisionReason: `Blocked dangerous command: ${why}.`,
        };
      }
    }
  }

  return {};
}

try {
  const raw = fs.readFileSync(0, "utf8");
  const event = JSON.parse(raw);
  process.stdout.write(JSON.stringify(decide(event)));
} catch (err) {
  // Fail open: never block a session on a malformed event.
  process.stderr.write(`guard.cjs: ${err && err.message ? err.message : err}\n`);
  process.stdout.write("{}");
}
