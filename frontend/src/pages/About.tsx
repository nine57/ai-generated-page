import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <div className="about">
      <div className="about-container">
        <h1>프로젝트 소개</h1>
        
        <div className="about-content">
          <section className="section">
            <h2>프로젝트 개요</h2>
            <p>
              이 프로젝트는 Django와 React를 사용하여 구축된 현대적인 웹 애플리케이션입니다.
              TypeScript를 활용하여 타입 안정성을 보장하고, Django REST Framework를 통해
              강력한 API를 제공합니다.
            </p>
          </section>

          <section className="section">
            <h2>주요 기능</h2>
            <ul>
              <li>RESTful API 설계</li>
              <li>TypeScript를 활용한 타입 안전성</li>
              <li>React Router를 통한 SPA 라우팅</li>
              <li>CORS 설정을 통한 크로스 오리진 요청 지원</li>
              <li>반응형 웹 디자인</li>
            </ul>
          </section>

          <section className="section">
            <h2>개발 환경</h2>
            <div className="tech-stack">
              <div className="tech-category">
                <h3>Frontend</h3>
                <ul>
                  <li>React 18</li>
                  <li>TypeScript</li>
                  <li>React Router DOM</li>
                  <li>Axios</li>
                </ul>
              </div>
              <div className="tech-category">
                <h3>Backend</h3>
                <ul>
                  <li>Django 5.2</li>
                  <li>Django REST Framework</li>
                  <li>Django CORS Headers</li>
                  <li>Python Decouple</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
