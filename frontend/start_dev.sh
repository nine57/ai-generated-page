#!/bin/bash

# React 개발 서버 실행 스크립트

echo "React 개발 서버를 시작합니다..."

# 의존성 설치 확인
echo "의존성을 확인하고 설치합니다..."
npm install

# 개발 서버 실행
echo "개발 서버를 실행합니다..."
echo "서버 주소: http://localhost:3000"
echo ""
echo "서버를 중지하려면 Ctrl+C를 누르세요."

npm start
