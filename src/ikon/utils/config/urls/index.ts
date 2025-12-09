export const BASE_URL = process.env.NEXT_BASE_PATH || "";

const url = new URL(BASE_URL);
console.log("** url **" + url);

const base = url.protocol + "//" + url.hostname;

console.log("-- Base -- " + base);

let port = "";
if (url.port != "") {
  port = ":" + url.port;
}
let wsProtocol = "ws:";
if (url.protocol == "https:") {
  wsProtocol = "wss:";
}
export const BASE_API_URL = base + port + "/rest";
export const UPLOAD_URL = base + port + "/upload";
export const DOWNLOAD_URL = base + port + "/download";
export const UA_RESOURCE_UPLOAD = base + port + "/uaresourceupload";
export const UA_RESOURCE_URL = base + port + "/portal/uaresource";
export const WS_URL = wsProtocol + "//" + url.hostname + port + "/realtime";
export const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || "";
export const BACKEND_AUTH_URL = process.env.BACKEND_AUTH_URL || "";
export const BACKEND_SOFTWARE_URL = process.env.BACKEND_SOFTWARE_URL || "";
export const BACKEND_IKON_SS_URL = process.env.BACKEND_IKON_SS_URL || "";
export const IKON_CHAT_URL = base + port + "/api";
export const IKON_CHAT_WS_URL =
  wsProtocol + "//" + process.env.IKON_DOMAIN + port + "/api";
export const LOGIN_PAGE_PATH =
  process.env.LOGIN_PAGE_PATH || base + port + `${process.env.URL_PREFIX}/login.html`;

// export const IKON_CHAT_URL = "https://localhost:8081"
// export const IKON_CHAT_WS_URL = "wss://localhost:8081/api"

console.log("** URL **", IKON_CHAT_URL);
console.log("** Chat WEBSOCKET ** ", IKON_CHAT_WS_URL);

console.log("BACKEND_SOFTWARE_URL");

console.log(process.env.EXTENDED_URL);
