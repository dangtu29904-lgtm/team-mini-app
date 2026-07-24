# Team Mini App — Starter Repository

Đây là **repo khởi đầu do PM tạo**, không phải đáp án hoàn chỉnh. Repo chỉ chuẩn bị cấu trúc Next.js/Express.js, quy ước làm việc và các điểm `TODO`. Mỗi học viên phải tự viết phần code hoặc cấu hình thuộc phạm vi được giao, commit trên branch riêng và tạo Pull Request.

## Kiến trúc bắt buộc

- Frontend: Next.js, port `3000`, thư mục `frontend/`
- Backend: Express.js, port `5000`, thư mục `backend/`
- Docker: Dockerfile cho frontend/backend và `docker-compose.yml`
- CI/CD: GitHub Actions chạy khi push hoặc merge vào `main`

## Trạng thái starter

| Hạng mục | PM đã chuẩn bị | Học viên phải làm |
|---|---|---|
| Frontend | Next.js package, App Router, trang placeholder | Thiết kế giao diện, fetch API, loading/error state |
| Backend | Express app/server tối thiểu | Tạo routes, controllers và các endpoint yêu cầu |
| Docker | File placeholder | Viết Dockerfile và Compose chạy được |
| CI/CD | Thư mục workflow rỗng | Tạo workflow checkout/build/verify hoặc deploy |
| Tài liệu | Checklist và báo cáo mẫu | Điền thông tin thật, lỗi gặp phải và cách xử lý |

> Starter hiện chỉ có `GET /starter` để xác nhận Express đã khởi động. Endpoint này không thay thế các API của đề bài.

## Phân công

### Thành viên 1 — Frontend

Branch: `feature/frontend`

Phạm vi chính:

- `frontend/src/app/`
- `frontend/src/components/`
- `frontend/src/lib/`

Yêu cầu:

- Hiển thị tên nhóm, mục tiêu và danh sách thành viên.
- Có nút **Kiểm tra trạng thái hệ thống**.
- Gọi backend để hiển thị thời gian server, trạng thái app và số lượng thành viên.
- Có trạng thái loading và thông báo lỗi cơ bản.

### Thành viên 2 — Backend + Docker/Deploy

Branches: `feature/api`, sau khi merge tiếp tục `feature/docker`

Phạm vi chính:

- `backend/src/`
- `frontend/Dockerfile`
- `backend/Dockerfile`
- `docker-compose.yml`

Yêu cầu backend:

- `GET /`
- `GET /api/info`
- `GET /api/members`
- `GET /health`

Yêu cầu Docker:

- Hai image build được.
- Frontend chạy port `3000`, backend chạy port `5000`.
- `docker compose up -d --build` chạy được.
- Frontend gọi được backend trong môi trường container.

### Thành viên 3 — CI/CD

Branch: `feature/cicd`

Phạm vi chính:

- `.github/workflows/`
- `scripts/`

Yêu cầu:

- Tạo workflow GitHub Actions.
- Checkout source code.
- Cài dependency/build hoặc kiểm tra source.
- Build Docker image.
- Nâng cao: SSH deploy lên server và kiểm tra `/health`.

### PM

Phạm vi:

- Tạo repo và thêm thành viên.
- Thống nhất branch/commit.
- Theo dõi tiến độ.
- Review Pull Request.
- Merge về `main`.
- Kiểm tra Docker, API, logs, health check và bản nộp cuối.

PM chỉ sửa code chuyên môn khi cần giải quyết conflict hoặc lỗi tích hợp; không làm thay toàn bộ phần của học viên.

## Quy trình Git

```bash
# Mỗi học viên clone repo trước

git checkout -b feature/frontend
# hoặc
git checkout -b feature/api
git checkout -b feature/docker
git checkout -b feature/cicd
```

Commit gợi ý:

```text
feat(frontend): build team homepage
feat(api): add info members and health endpoints
chore(docker): add dockerfiles and compose
ci: add build workflow
```

Mỗi thay đổi phải được push và tạo Pull Request. PM review rồi mới merge.

## Chạy starter local

```bash
npm run install:all
```

Terminal 1:

```bash
npm run dev:backend
```

Terminal 2:

```bash
npm run dev:frontend
```

- Frontend placeholder: `http://localhost:3000`
- Backend starter check: `http://localhost:5000/starter`

Các endpoint chính của đề bài chưa tồn tại cho đến khi Thành viên 2 triển khai.

## Điều kiện hoàn thành

- Frontend gọi API thành công.
- Bốn endpoint backend trả response đúng.
- Docker Compose chạy được.
- Workflow GitHub Actions chạy thành công.
- Có branch, commit rõ ràng và ít nhất hai Pull Request.
- Có ảnh logs, health check, giao diện/API và workflow.
- Hoàn thiện `teamwork-devops-summary.txt` và `docs/system-diagram.md`.
