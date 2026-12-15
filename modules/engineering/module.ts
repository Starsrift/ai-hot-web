import { defineModule } from "@aihot/contracts/modules";

export default defineModule({
  name: "engineering",
  pages: [
    { path: "engineering", file: "web/page.tsx", id: "engineering-atlas" },
  ],
  apiPaths: [
    /^\/api\/v1\/engineering(?:\/|$)/,
  ],
});
