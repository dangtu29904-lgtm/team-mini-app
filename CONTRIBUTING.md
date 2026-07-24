# Quy ước làm việc

## Branch

- `main`: phiên bản đã được PM review.
- `feature/frontend`: phần Next.js.
- `feature/api`: phần Express API.
- `feature/docker`: Docker và deploy thủ công.
- `feature/cicd`: GitHub Actions và deploy tự động.

Không commit trực tiếp vào `main` sau commit khởi tạo của PM.

## Pull Request

- PR phải mô tả phần đã làm và cách kiểm tra.
- Không merge khi workflow đang lỗi.
- Không sửa file ngoài phạm vi nếu chưa trao đổi với PM.
- PM có quyền yêu cầu tách PR khi thay đổi quá lớn.

## Commit

Dùng commit nhỏ, mô tả được mục đích. Ví dụ:

```text
feat(frontend): add system status button
fix(api): return server time in ISO format
chore(docker): connect frontend and backend services
ci: build images on main push
```
