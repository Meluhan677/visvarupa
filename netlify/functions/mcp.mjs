// /api/mcp on Netlify: the same stateless MCP server as api/mcp.js on Vercel.
import * as api from "../../api/mcp.js";
import { route } from "../lib/route.mjs";

export default route(api);
export const config = { path: "/api/mcp" };
