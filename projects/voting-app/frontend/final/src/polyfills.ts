// Anchor TS dùng `Buffer` của Node khi mã hoá instruction và đọc account.
// Trình duyệt không có sẵn, nên gắn bản `buffer` vào globalThis trước mọi import khác.
import { Buffer } from "buffer";

globalThis.Buffer ??= Buffer;
