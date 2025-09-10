import React, { useState, useEffect } from 'react';
import { apiService, HealthResponse } from '../services/apiService';
import './Home.css';

const Home: React.FC = () => {
  const [apiStatus, setApiStatus] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApiStatus = async () => {
      try {
        const response = await apiService.getHealth();
        setApiStatus(response.data);
        setError(null);
      } catch (err) {
        setError('API 서버에 연결할 수 없습니다.');
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApiStatus();
  }, []);

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Django + React 웹 애플리케이션</h1>
        <p>TypeScript와 Django REST Framework를 사용한 현대적인 웹 애플리케이션입니다.</p>
      </div>

      <div className="content-section">
        <div className="card">
          <h2>기술 스택</h2>
          <ul>
            <li>Frontend: React + TypeScript</li>
            <li>Backend: Django + Django REST Framework</li>
            <li>Database: SQLite (개발용)</li>
            <li>Styling: CSS3</li>
          </ul>
        </div>

        <div className="card">
          <h2>API 상태</h2>
          {loading ? (
            <p>로딩 중...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : apiStatus ? (
            <div>
              <p className="status">상태: {apiStatus.status}</p>
              <p>메시지: {apiStatus.message}</p>
              <p>버전: {apiStatus.version}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Home;
