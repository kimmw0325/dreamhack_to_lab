# Dreamhack to Lab

Dreamhack에서 학습한 웹 보안 취약점을 직접 만든 미니 웹앱에 재현하고, 공격 과정과 보안 패치 과정을 정리하는 프로젝트입니다.

## 프로젝트 목표

이 프로젝트의 목표는 단순히 웹해킹 문제를 푸는 것이 아니라, 배운 취약점을 직접 코드로 구현하고 로컬 환경에서 공격을 재현한 뒤 안전하게 패치하는 것입니다.

## 핵심 흐름

1. Dreamhack 문제 풀이
2. 취약점 개념 정리
3. 같은 취약점을 가진 미니 웹앱 구현
4. 로컬 환경에서 공격 재현
5. 취약 코드 원인 분석
6. 보안 패치 적용
7. 패치 후 재검증
8. GitHub Write-up 작성

## 실습 취약점

- SQL Injection
- XSS
- Broken Access Control
- Weak Password Storage
- File Upload Vulnerability
- Session / Cookie Security
- Command Injection

## 기술 스택

- Node.js
- Express
- SQLite
- HTML / CSS
- Burp Suite or OWASP ZAP

## 프로젝트 구조

```text
dreamhack-to-lab/
├── app/
│   └── backend/
├── labs/
│   ├── sqli-login-lab/
│   ├── xss-board-lab/
│   ├── access-control-lab/
│   ├── file-upload-lab/
│   └── command-injection-lab/
├── writeups/
├── payloads/
└── screenshots/
```

## Backend Setup

```bash
cd app/backend
npm install
npm run dev
```
Server URL:

http://localhost:3000

Expected response:

Dreamhack to Lab server is running

## 주의사항

이 프로젝트의 모든 공격 실습은 로컬 환경 또는 합법적인 실습 환경에서만 진행합니다.
실제 서비스나 타인의 서버를 대상으로 공격을 시도하지 않습니다.

## Database Setup

This project uses SQLite for local security labs.

Database schema:

```text
app/backend/src/db/schema.sql