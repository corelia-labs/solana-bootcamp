# Module 12: Privacy & ZK on Solana (Optional)

## Kết quả đầu ra

Sau module này, học viên có thể:

- phân biệt dữ liệu public, private witness và metadata vẫn bị lộ;
- giải thích trọn flow `note → commitment → Merkle root → proof → nullifier → output note`;
- viết và test relation ở TypeScript trước khi biểu diễn nó bằng constraint;
- tạo và verify một proof Noir/Barretenberg ở local;
- thiết kế ranh giới CPI an toàn giữa application program và verifier program trên Solana.

Module không xây mixer hay private token production. Noir proof được verify bằng backend
Barretenberg ở local; nó **không** được đưa thẳng vào ZK ElGamal Proof Program của Solana.

## Câu chuyện xuyên suốt

Alice sở hữu một private note có `amount = 10`. Onchain chỉ lưu commitment của note trong
Merkle tree. Khi tiêu note, Alice chứng minh mình biết preimage của một leaf thuộc current root,
công bố nullifier duy nhất để chặn double-spend, và tạo output commitment mới có cùng amount.

Đọc [nội dung chi tiết từng lesson](./lessons.md) trước khi làm lab. Video của module đi theo
[code-along từng bước](./code-along.md), tạo project [Private Note](../../projects/private-note/README.md) từ đầu.

## Lab ba tầng

Lab nằm tại [exercises/privacy-zk-lab](../../exercises/privacy-zk-lab/README.md):

1. **TypeScript mental model:** kiểm tra trực tiếp witness/relation; đây không phải ZK.
2. **Noir circuit:** constraint và proof thật, verify local bằng Barretenberg.
3. **Solana boundary:** mock verifier CPI và nullifier PDA để học integration; đây không phải
   production proof verifier.

## Sản phẩm nộp

- hai diagram đánh dấu public/private và offchain/onchain;
- TypeScript relation tests cho valid, invalid và replay cases;
- Noir circuit, output `nargo test` và log `bb verify`;
- Anchor CPI/replay tests;
- [threat-model worksheet](./threat-model.md) đã điền.

## Tài liệu tham khảo

Các trang docs video Module 12 dẫn tới:

- [Getting Started Manually](https://noir-lang.org/docs/getting_started_manually) (docs Noir): cài `noirup`, `bbup`, rồi `nargo check`, `nargo execute`, `bb prove`, `bb verify`. Docs đang ở bản mới hơn; khóa học ghim `nargo 1.0.0-beta.20` và `bb 3.0.0-nightly.20251104`.
- [Hash methods](https://noir-lang.org/docs/libraries/standard_library/cryptographic_primitives/hashes) (docs Noir): `std::hash::pedersen_hash` mà circuit dùng.
- [Tests](https://noir-lang.org/docs/tooling/tests) (docs Noir): `#[test]`, `#[test(should_fail)]` và `nargo test --show-output`.
- [ZK ElGamal Proof Program](https://docs.anza.xyz/runtime/zk-elgamal-proof) (docs Agave): các loại proof cố định mà Token-2022 Confidential Transfers dùng, và context state account.
- [Confidential Transfer](https://solana.com/docs/tokens/extensions/confidential-transfer/create-token-account) (docs Solana): luồng tạo token account có confidential transfer.

## Điều kiện tiên quyết

Hoàn thành Module 3 và Module 5. Noir và Barretenberg chỉ cần cài nếu làm tầng 2; Anchor
toolchain của khóa học chỉ cần cho tầng 3.

## Điều hướng

Module trước: [Module 11](../module-11-amm/README.md) · Module tiếp theo:
[Module 13](../module-13-indexing/README.md) ·
[Bản đồ phụ thuộc](../../docs/module-dependencies.md)
