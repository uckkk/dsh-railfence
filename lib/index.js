import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "栅栏密码";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "railfence_encrypt",
    description: "栅栏密码加密。",
    parameters: {"text":{"type":"string","required":true,"description":"明文"},"rails":{"type":"integer","required":true,"description":"栅栏数"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const rails = Math.max(2, a.rails | 0); const s = String(a.text).replace(/\s+/g, "").toUpperCase(); const rows = Array.from({ length: rails }, () => []); let r = 0, dir = 1; for (const c of s) { rows[r].push(c); r += dir; if (r === rails - 1 || r === 0) dir = -dir; } return { output: rows.map((x) => x.join("")).join("") }; })(args),
  }));
}

export { apply, inject, name };
