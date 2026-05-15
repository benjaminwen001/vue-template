import fs from "node:fs";

// 從 audit_output.json 讀取 JSON
const data = fs.readFileSync("audit_output.json", "utf-8"); 
const url =
  "https://consent-offered-bodies-describe.trycloudflare.com/mcp-server/http";

fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: data,
})
  .then((res) => console.log("傳送成功，狀態碼:", res.status))
  .catch((err) => console.error("傳送失敗:", err));
