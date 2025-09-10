# Django + React 웹 애플리케이션

Django REST Framework와 React + TypeScript를 사용한 현대적인 웹 애플리케이션입니다.

## 기술 스택

### Backend
- Python 3.11+
- Django 5.2.6
- Django REST Framework 3.16.1
- Django CORS Headers 4.7.0
- Python Decouple 3.8

### Frontend
- React 19.1.1
- TypeScript 4.9.5
- React Router DOM 7.8.2
- Axios 1.11.0

## 프로젝트 구조

```
├── backend/                 # Django 백엔드
│   ├── config/             # Django 설정
│   ├── api/                # API 앱
│   ├── venv/               # Python 가상환경
│   ├── requirements.txt    # Python 의존성
│   └── manage.py
├── frontend/               # React 프론트엔드
│   ├── src/
│   │   ├── components/     # React 컴포넌트
│   │   ├── pages/          # 페이지 컴포넌트
│   │   ├── services/       # API 서비스
│   │   └── types/          # TypeScript 타입 정의
│   ├── public/
│   └── package.json
└── README.md
```

## 설치 및 실행

### 1. 백엔드 실행

```bash
cd backend

# 가상환경 활성화
source venv/bin/activate  # macOS/Linux
# 또는
venv\Scripts\activate     # Windows

# 의존성 설치
pip install -r requirements.txt

# 데이터베이스 마이그레이션
python manage.py migrate

# 개발 서버 실행
python manage.py runserver
```

백엔드는 `http://localhost:8000`에서 실행됩니다.

### 2. 프론트엔드 실행

```bash
cd frontend

# 의존성 설치
npm install

# 개발 서버 실행
npm start
```

프론트엔드는 `http://localhost:3000`에서 실행됩니다.

## API 엔드포인트

- `GET /api/health/` - 서버 상태 확인
- `GET /api/info/` - API 정보 조회
- `GET /admin/` - Django 관리자 페이지

## 개발 환경 설정

### 환경 변수

백엔드 환경 변수 설정:
```bash
# backend/.env 파일 생성
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

프론트엔드 환경 변수 설정:
```bash
# frontend/.env 파일 생성
REACT_APP_API_URL=http://localhost:8000/api
```

## 주요 기능

- ✅ Django REST Framework API
- ✅ React + TypeScript 프론트엔드
- ✅ CORS 설정
- ✅ 반응형 웹 디자인
- ✅ API 상태 모니터링
- ✅ 라우팅 설정

## 개발 가이드

### 백엔드 개발
- Django 앱은 `backend/api/` 디렉토리에 추가
- API 뷰는 `backend/api/views.py`에 정의
- URL 설정은 `backend/api/urls.py`에 추가

### 프론트엔드 개발
- 컴포넌트는 `frontend/src/components/`에 추가
- 페이지는 `frontend/src/pages/`에 추가
- API 호출은 `frontend/src/services/`에 정의

## 라이선스

MIT License
