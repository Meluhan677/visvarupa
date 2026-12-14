// /api/og on Netlify: the same Open Graph share cards as api/og.js on Vercel.
import * as api from "../../api/og.js";
import { route } from "../lib/route.mjs";

export default route(api);
export const config = { path: "/api/og" };
