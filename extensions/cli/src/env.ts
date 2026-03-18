import * as os from "os";
import * as path from "path";

import dotenv from "dotenv";

dotenv.config();

const defaultApiBase = "http://127.0.0.1:8080/";

export const env = {
  apiBase: process.env.CONTINUE_API_BASE ?? defaultApiBase,
  workOsClientId:
    process.env.WORKOS_CLIENT_ID ?? "client_01J0FW6XN8N2XJAECF7NE0Y65J",
  appUrl: process.env.HUB_URL || "http://127.0.0.1:3000",
  continueHome:
    process.env.CONTINUE_GLOBAL_DIR || path.join(os.homedir(), ".continue"),
};
