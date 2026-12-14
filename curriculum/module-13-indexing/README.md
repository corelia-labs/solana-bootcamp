# Module 13: Data Indexing (Optional)

## Kết quả đầu ra

Biến program events thành application data có thể query và hiểu trade-off giữa RPC/indexer.

## Bài học

Đọc [nội dung chi tiết từng lesson](./lessons.md), rồi gõ theo [code-along từng bước](./code-along.md) từ project trống đến bản `final`.

1. Why indexing matters and RPC limitations
2. RPC versus indexer
3. Anchor events and logs
4. Geyser concept
5. Carbon and Yellowstone overview
6. Simple event indexer
7. PostgreSQL persistence
8. REST API for frontend

## Sản phẩm nộp

Emit one domain event, ingest it idempotently, store transaction signature/slot, expose a bounded API, and demonstrate reconnect/backfill behavior.

Project: [Vote Indexer](../../projects/voting-app/indexer/README.md). Lab ngắn không cần RPC/PostgreSQL: [Data Indexing starter/solution](../../exercises/indexing-lab/README.md).

## Tài liệu tham khảo

Tài liệu của các công cụ và khái niệm video Module 13 nhắc tới:

- [Emit Events](https://www.anchor-lang.com/docs/features/events) (docs Anchor): `#[event]`, `emit!` và cách đọc event từ log.
- [Solana Validator Geyser Plugins](https://docs.anza.xyz/validator/geyser) (docs Agave): giao diện plugin Geyser của validator.
- [Yellowstone gRPC](https://github.com/rpcpool/yellowstone-grpc): plugin Geyser mở stream gRPC cho account, transaction và slot, kèm bộ lọc.
- [Carbon](https://github.com/sevenlabs-hq/carbon): framework indexing viết bằng Rust, chia datasource, decoder và processor.
- [Modules: TypeScript](https://nodejs.org/api/typescript.html) (docs Node.js): Node chạy thẳng file `.ts` bằng type stripping và các giới hạn cú pháp đi kèm.
- [INSERT](https://www.postgresql.org/docs/16/sql-insert.html) (docs PostgreSQL 16): mệnh đề `ON CONFLICT` dùng để lưu idempotent.

## Điều kiện tiên quyết

Hoàn thành Module 5–6; đây là nhánh tự chọn.

## Điều hướng

Module trước: [Module 12](../module-12-privacy-zk/README.md) · Module tiếp theo: [Module 14](../module-14-forecasting/README.md) · [Bản đồ phụ thuộc](../../docs/module-dependencies.md)
