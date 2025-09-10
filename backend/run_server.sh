#!/bin/bash

# Django 개발 서버 실행 스크립트

echo "Django 개발 서버를 시작합니다..."

# 가상환경 활성화
source venv/bin/activate

# 의존성 설치 확인
echo "의존성을 확인하고 설치합니다..."
pip install -r requirements.txt

# 데이터베이스 마이그레이션
echo "데이터베이스를 마이그레이션합니다..."
python manage.py migrate

# 개발 서버 실행
echo "개발 서버를 실행합니다..."
echo "서버 주소: http://localhost:8000"
echo "API 주소: http://localhost:8000/api/"
echo "관리자 페이지: http://localhost:8000/admin/"
echo ""
echo "서버를 중지하려면 Ctrl+C를 누르세요."

python manage.py runserver
