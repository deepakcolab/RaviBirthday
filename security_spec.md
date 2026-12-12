# Security Specification — Ravi Kumar Chaursiya Birthday Guestbook

## 1. Data Invariants
1. Every birthday wish in `/wishes/{wishId}` must be created by a verified Google-authenticated user (`request.auth.token.email_verified == true`), with `authorUid == request.auth.uid`, `cheersCount == 0`, `isPublic == true`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
2. Public guestbook reads (`get`, `list`) never expose PII (`email`, `phone`, `address`) and strictly enforce `resource.data.isPublic == true`.
3. Only the wish's original author or the bootstrapped admin (`sonudeepak00@gmail.com`, verified email) may edit the text fields (`authorName`, `relationship`, `message`, `accent`, `updatedAt`) or delete the wish.
4. Cheers on a wish are stored in `/wishes/{wishId}/cheers/{userId}` where `userId == request.auth.uid`. Incrementing or decrementing `cheersCount` on `/wishes/{wishId}` MUST occur atomically in the same batch as creating or deleting the corresponding `/wishes/{wishId}/cheers/{userId}` document (`existsAfter` / `getAfter` invariants).
5. All document IDs (`wishId`, `userId`) are validated with `^[a-zA-Z0-9_\-]+$` (length 1–128) on single-document operations, and every string field enforces explicit min/max length bounds matching `firebase-blueprint.json`.

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Wish Creation**: Create `/wishes/w1` without `request.auth`.
2. **Unverified Email Spoofing**: Create or delete `/wishes/w1` with `email: "sonudeepak00@gmail.com"` and `email_verified: false`.
3. **Identity Spoofing on Create**: Create `/wishes/w2` as `uid_a` setting `authorUid: "uid_b"`.
4. **Shadow / Ghost Field Injection**: Create `/wishes/w3` with all valid fields plus `"isVerified": true` or `"role": "admin"`.
5. **Initial Cheers Stuffing**: Create `/wishes/w4` with `cheersCount: 999`.
6. **Client Timestamp Tampering**: Create `/wishes/w5` with a forged past/future `createdAt` (`!= request.time`).
7. **Denial-of-Wallet Oversized String**: Create `/wishes/w6` with a 5,000-character `message` (`> 600` maxLength).
8. **Poisoned Document ID**: Create `/wishes/bad..id$$$` with disallowed characters or >128 chars.
9. **Unauthorized Edit by Non-Owner**: Update `message` of `uid_a`'s wish while signed in as `uid_b`.
10. **Immutable Field Tampering**: Owner updates their wish while attempting to change `authorUid` or `createdAt`.
11. **Desynchronized Cheer Inflation**: Verified user increments `cheersCount` by `+1` (or `+5`) without atomically creating `/wishes/{wishId}/cheers/{uid}`.
12. **Orphaned Cheer Write**: Verified user creates `/wishes/nonexistent_id/cheers/{uid}` when the parent wish does not exist or without incrementing `cheersCount`.
