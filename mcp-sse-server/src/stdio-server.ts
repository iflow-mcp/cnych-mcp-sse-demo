#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { server as mcpServer } from "./mcp-server.js";

async function main() {
  console.error("启动 MCP stdio 服务器...");
  
  // 创建stdio传输对象
  const transport = new StdioServerTransport();
  
  // 连接MCP服务器
  await mcpServer.connect(transport);
  
  console.error("MCP stdio 服务器已启动");
}

main().catch((error) => {
  console.error("启动失败:", error);
  process.exit(1);
});