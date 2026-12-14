// /api/meta on Netlify: route-specific Open Graph tags for link-preview crawlers (see edge-functions/crawler-meta.js).
import * as api from "../../api/meta.js";
import { route } from "../lib/route.mjs";

export default route(api);
export const config = { path: "/api/meta" };
