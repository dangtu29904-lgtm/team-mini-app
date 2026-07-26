'use client';

import { useState } from 'react';

export default function HomePage() {
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Lấy API URL từ biến môi trường hoặc fallback về localhost:5000
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  const handleCheckStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      // Gọi endpoint /api/info từ Backend
      const res = await fetch(`${API_URL}/api/info`);
      if (!res.ok) {
        throw new Error(`Lỗi kết nối máy chủ (Mã lỗi: ${res.status})`);
      }
      const data = await res.json();
      setStatusData(data);
    } catch (err) {
      setError(err.message || 'Không thể kết nối tới máy chủ Backend!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="starter-page" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      {/* 1. Tên nhóm & Mục tiêu */}
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Team Mini App</h1>
        <p style={{ fontSize: '1.1rem', color: '#888' }}>
          <strong>Mục tiêu dự án:</strong> Xây dựng ứng dụng Mini App hoàn chỉnh kết hợp giữa Next.js (Frontend), Express.js (Backend) và đóng gói bằng Docker.
        </p>
      </header>

      {/* 2. Danh sách thành viên */}
      <section style={{ marginBottom: '2rem' }}>
        <h2>Danh sách thành viên</h2>
        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem', lineHeight: '1.8' }}>
          <li><strong>Lê Tiến Dũng</strong> — Thành viên 1 (Frontend + Backend)</li>
          <li>Thành viên 2</li>
          <li>Thành viên 3</li>
        </ul>
      </section>

      {/* 3. Chức năng Kiểm tra trạng thái hệ thống */}
      <section style={{ borderTop: '1px solid #444', paddingTop: '1.5rem' }}>
        <h2>Kiểm tra trạng thái hệ thống</h2>

        <button
          onClick={handleCheckStatus}
          disabled={loading}
          style={{
            padding: '10px 20px',
            fontSize: '1rem',
            backgroundColor: loading ? '#555' : '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '1rem',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Đang kiểm tra...' : 'Kiểm tra trạng thái hệ thống'}
        </button>

        {/* Trạng thái Loading */}
        {loading && (
          <p style={{ marginTop: '1rem', color: '#0070f3' }}>⏳ Đang kết nối tới máy chủ backend...</p>
        )}

        {/* Trạng thái Lỗi */}
        {error && (
          <div style={{ marginTop: '1rem', color: '#ff4d4f', padding: '10px', border: '1px solid #ff4d4f', borderRadius: '5px' }}>
            ⚠️ <strong>Lỗi:</strong> {error}
          </div>
        )}

        {/* Kết quả khi gọi API thành công */}
        {statusData && !loading && (
          <div style={{ marginTop: '1.5rem', padding: '15px', border: '1px solid #333', borderRadius: '5px' }}>
            <p style={{ margin: '5px 0' }}>🕒 <strong>Thời gian Server:</strong> {statusData.serverTime || statusData.time || new Date().toLocaleString()}</p>
            <p style={{ margin: '5px 0' }}>🟢 <strong>Trạng thái App:</strong> {statusData.status || 'OK'}</p>
            <p style={{ margin: '5px 0' }}>👥 <strong>Số lượng thành viên:</strong> {statusData.memberCount || statusData.membersCount || 3}</p>
          </div>
        )}
      </section>
    </main>
  );
}