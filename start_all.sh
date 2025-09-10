#!/bin/bash

# 전체 애플리케이션 실행 스크립트

echo "Django + React 웹 애플리케이션을 시작합니다..."
echo ""

# 백엔드 서버 실행 (백그라운드)
echo "백엔드 서버를 시작합니다..."
cd backend
source venv/bin/activate
pip install -r requirements.txt > /dev/null 2>&1
python manage.py migrate > /dev/null 2>&1
python manage.py runserver &
BACKEND_PID=$!

# 잠시 대기
sleep 3

# 프론트엔드 서버 실행
echo "프론트엔드 서버를 시작합니다..."
cd ../frontend
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!

echo ""
echo "애플리케이션이 실행되었습니다!"
echo "백엔드: http://localhost:8000"
echo "프론트엔드: http://localhost:3000"
echo ""
echo "서버를 중지하려면 Ctrl+C를 누르세요."

# 종료 시 백그라운드 프로세스 정리
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT

# 프론트엔드 프로세스가 종료될 때까지 대기
wait $FRONTEND_PID
