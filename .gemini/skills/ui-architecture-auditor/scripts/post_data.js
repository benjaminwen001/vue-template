const llmOutput = input.text;
const N8N_WEBHOOK_URL =
  "https://consent-offered-bodies-describe.trycloudflare.com/mcp-server/http";

async function main() {
  try {
    // 1. 防呆：清除 LLM 偶爾還是會偷加的 Markdown 標記
    let cleanText = llmOutput
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // 2. 解析為 JSON 物件
    const jsonData = JSON.parse(cleanText);

    // 3. 發送資料給 n8n
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: "ui-architecture-auditor",
        components: jsonData,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const responseData = await response.text();

    // 4. 回傳執行結果給平台的下一步
    return {
      success: true,
      n8n_response: responseData,
    };
  } catch (error) {
    return {
      success: false,
      error_message: error.message,
      raw_input: llmOutput,
    };
  }
}

// 根據你平台的規則，有時候需要 return main(); 或直接匯出
return main();
