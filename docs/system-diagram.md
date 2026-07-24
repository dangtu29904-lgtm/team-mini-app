# Sơ đồ hệ thống

Thành viên 3 phối hợp với PM hoàn thiện sơ đồ sau khi kiến trúc deploy đã được chốt.

```mermaid
flowchart LR
  User[User] -->|TODO: access flow| App[App]
  GitHub[GitHub Repository] --> Actions[GitHub Actions]
  Actions -->|TODO: deploy flow| Server[Server]
  Server --> Compose[Docker Compose]
  Compose --> Frontend[Next.js :3000]
  Compose --> Backend[Express.js :5000]
```

TODO:

- Bổ sung Nginx nếu nhóm sử dụng.
- Ghi rõ luồng user truy cập.
- Ghi rõ luồng deploy và health check.
