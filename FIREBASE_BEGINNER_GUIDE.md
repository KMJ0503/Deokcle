# 🔥 Firebase 초보자 완벽 가이드

Firebase는 **Google에서 제공하는 백엔드 서비스**입니다.
데이터베이스, 인증, 파일 저장 등을 쉽게 구현할 수 있습니다.

---

## 📋 목차
1. [Firebase 가입](#1-firebase-가입)
2. [프로젝트 생성](#2-프로젝트-생성)
3. [Authentication 설정](#3-authentication-설정)
4. [Firestore Database 설정](#4-firestore-database-설정)
5. [Storage 설정](#5-storage-설정)
6. [웹 앱 등록](#6-웹-앱-등록)
7. [.env 파일 설정](#7-env-파일-설정)
8. [테스트 하기](#8-테스트-하기)

---

## 1️⃣ Firebase 가입

### 1-1. Google 계정 준비

Firebase를 사용하려면 **Google 계정**이 필요합니다.

- Google 계정이 없으면: https://accounts.google.com 에서 회원가입

### 1-2. Firebase Console 접속

1. 브라우저에서 https://console.firebase.google.com 접속
2. **Google 계정으로 로그인** 클릭
3. 이메일 입력 → 비밀번호 입력 → 로그인

<img src="https://via.placeholder.com/600x300?text=Firebase+Console+Login" alt="Firebase 로그인 페이지" />

---

## 2️⃣ 프로젝트 생성

### 2-1. 새 프로젝트 만들기

1. Firebase Console 페이지에서 **프로젝트 만들기** 또는 **+ 프로젝트 추가** 버튼 클릭

<img src="https://via.placeholder.com/600x300?text=Create+New+Project+Button" alt="새 프로젝트 만들기 버튼" />

### 2-2. 프로젝트 이름 입력

1. **프로젝트 이름** 입력란에 `Deokcle` 입력
2. **계속** 클릭

<img src="https://via.placeholder.com/600x300?text=Project+Name+Input" alt="프로젝트 이름 입력" />

### 2-3. Google Analytics 설정

1. **이 프로젝트에 대해 Google Analytics 사용 설정** 체크박스
   - ✅ 체크 (선택사항, 나중에 해도 됨)
2. **계속** 클릭

<img src="https://via.placeholder.com/600x300?text=Google+Analytics+Setup" alt="Google Analytics 설정" />

### 2-4. Google Analytics 계정 선택

1. **계정** 드롭다운에서 기본 계정 선택
2. **프로젝트 만들기** 클릭

<img src="https://via.placeholder.com/600x300?text=Analytics+Account" alt="Analytics 계정 선택" />

### 2-5. 프로젝트 생성 완료 대기

브라우저에서 진행 표시줄이 표시됩니다.
**약 1-2분 정도** 소요됩니다.

완료되면 자동으로 다음 페이지로 이동합니다. ✅

---

## 3️⃣ Authentication 설정

### 3-1. Authentication 메뉴 열기

1. 왼쪽 사이드바에서 **Authentication** 클릭

<img src="https://via.placeholder.com/300x400?text=Left+Sidebar+Menu" alt="왼쪽 사이드바 메뉴" />

### 3-2. 시작하기 클릭

1. 중앙에 **시작하기** 버튼 클릭

<img src="https://via.placeholder.com/600x300?text=Authentication+Get+Started" alt="Authentication 시작하기" />

### 3-3. 이메일/비밀번호 로그인 방법 선택

1. 로그인 방법 목록에서 **이메일/비밀번호** 찾기
2. 클릭

<img src="https://via.placeholder.com/600x300?text=Email+Password+Method" alt="이메일/비밀번호 선택" />

### 3-4. 이메일/비밀번호 활성화

1. **활성화** 토글 클릭 (파란색으로 변함)

<img src="https://via.placeholder.com/600x300?text=Enable+Email+Password" alt="이메일/비밀번호 활성화" />

### 3-5. 저장

1. **저장** 버튼 클릭

<img src="https://via.placeholder.com/600x300?text=Save+Button" alt="저장 버튼" />

✅ **완료!** Authentication 설정이 끝났습니다.

---

## 4️⃣ Firestore Database 설정

### 4-1. Firestore Database 메뉴 열기

1. 왼쪽 사이드바에서 **Firestore Database** 클릭

<img src="https://via.placeholder.com/300x400?text=Firestore+Menu" alt="Firestore 메뉴" />

### 4-2. 데이터베이스 만들기

1. **데이터베이스 만들기** 또는 **+ 데이터베이스 만들기** 버튼 클릭

<img src="https://via.placeholder.com/600x300?text=Create+Database" alt="데이터베이스 만들기" />

### 4-3. 위치 선택

**중요: 아시아 지역 선택 (빠른 속도)**

1. 위치 선택 드롭다운
2. 찾기: **asia-northeast1** (도쿄 - 한국과 가장 가까움)
3. 클릭

**또는 기본값 사용해도 무방합니다.**

<img src="https://via.placeholder.com/600x300?text=Select+Location" alt="위치 선택" />

### 4-4. 보안 규칙 선택 (중요!)

1. **테스트 모드에서 시작** 선택
   - ℹ️ 이것은 개발 중에만 사용합니다
   - 나중에 배포할 때는 보안 규칙을 수정합니다

2. **만들기** 클릭

<img src="https://via.placeholder.com/600x300?text=Select+Test+Mode" alt="테스트 모드 선택" />

### 4-5. Firestore 생성 완료 대기

약 1-2분 소요됩니다.

완료되면 데이터베이스 페이지가 표시됩니다. ✅

<img src="https://via.placeholder.com/600x300?text=Firestore+Created" alt="Firestore 생성 완료" />

---

## 5️⃣ Storage 설정

### 5-1. Storage 메뉴 열기

1. 왼쪽 사이드바에서 **Storage** 클릭

<img src="https://via.placeholder.com/300x400?text=Storage+Menu" alt="Storage 메뉴" />

### 5-2. 시작하기

1. **시작하기** 버튼 클릭

<img src="https://via.placeholder.com/600x300?text=Storage+Get+Started" alt="Storage 시작하기" />

### 5-3. 보안 규칙 선택

1. **테스트 모드에서 시작** 선택

<img src="https://via.placeholder.com/600x300?text=Storage+Test+Mode" alt="Storage 테스트 모드" />

### 5-4. 위치 선택

1. 위치: **asia-northeast1** 선택 (또는 기본값)
2. **완료** 클릭

<img src="https://via.placeholder.com/600x300?text=Storage+Location" alt="Storage 위치 선택" />

### 5-5. Storage 생성 완료 대기

약 1-2분 소요됩니다. ✅

---

## 6️⃣ 웹 앱 등록

### 6-1. 프로젝트 설정 열기

1. 왼쪽 상단의 **톱니바퀴 ⚙️** 아이콘 클릭
2. **프로젝트 설정** 클릭

<img src="https://via.placeholder.com/600x300?text=Project+Settings" alt="프로젝트 설정" />

### 6-2. 앱 탭으로 이동

1. 상단 탭에서 **앱** 클릭

<img src="https://via.placeholder.com/600x300?text=Apps+Tab" alt="앱 탭" />

### 6-3. 웹 앱 추가

1. **앱 추가** 클릭
2. **웹** 선택

<img src="https://via.placeholder.com/600x300?text=Add+Web+App" alt="웹 앱 추가" />

### 6-4. 앱 이름 입력

1. **앱 이름**: `Deokcle Web` 입력
2. **앱 등록** 클릭

<img src="https://via.placeholder.com/600x300?text=App+Name+Input" alt="앱 이름 입력" />

### 6-5. Firebase 설정값 복사 (매우 중요!)

다음과 같은 코드가 표시됩니다:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxxx...",
  authDomain: "deokcle-xxx.firebaseapp.com",
  projectId: "deokcle-xxx",
  storageBucket: "deokcle-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

**이 정보를 복사하세요!** (각 값을 따로 복사하기)

<img src="https://via.placeholder.com/600x400?text=Firebase+Config" alt="Firebase 설정값" />

---

## 7️⃣ .env 파일 설정

### 7-1. 프로젝트 폴더 열기

```bash
# 프로젝트 폴더 열기
cd Deokcle-MVP
```

### 7-2. .env 파일 생성

텍스트 에디터 (VS Code 권장)에서:

1. **파일 → 새로 만들기** 또는 **Ctrl+N**
2. 아래 내용 입력:

```env
VITE_FIREBASE_API_KEY=AIzaSyDxxx...
VITE_FIREBASE_AUTH_DOMAIN=deokcle-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=deokcle-xxx
VITE_FIREBASE_STORAGE_BUCKET=deokcle-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

### 7-3. Firebase 설정값 붙여넣기

위에서 복사한 값들을 각각 붙여넣으세요.

**예시:**
```env
VITE_FIREBASE_API_KEY=AIzaSyDxxxxx1234567890abcdefghijklmno
VITE_FIREBASE_AUTH_DOMAIN=deokcle-aaa11.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=deokcle-aaa11
VITE_FIREBASE_STORAGE_BUCKET=deokcle-aaa11.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=987654321
VITE_FIREBASE_APP_ID=1:987654321:web:fedcba987654321
```

### 7-4. 파일 저장

1. **파일 → 다른 이름으로 저장** 또는 **Ctrl+Shift+S**
2. 파일명: `.env` (점으로 시작)
3. 위치: 프로젝트 루트 폴더 (Deokcle-MVP)
4. 저장

✅ **완료!**

---

## 8️⃣ 테스트 하기

### 8-1. 모든 설정이 완료되었으니 이제 실행해봅시다!

```bash
# 1. 프로젝트 폴더로 이동
cd Deokcle-MVP

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

### 8-2. 브라우저에서 테스트

1. 브라우저에서 http://localhost:5173 접속
2. **회원가입** 클릭
3. 테스트 계정 정보 입력:
   - 이메일: `test@example.com`
   - 닉네임: `테스트유저`
   - 성별: 남성 또는 여성
   - 체형: 비만 또는 마른
   - 비밀번호: `123456`
   - 비밀번호 확인: `123456`
4. **회원가입** 클릭

### 8-3. 확인 방법

**성공 확인:**
- ✅ 회원가입 후 로그인 화면으로 이동
- ✅ 이메일과 비밀번호로 로그인 가능
- ✅ 로그인 후 홈 화면(퀘스트) 표시

**Firebase Console에서도 확인:**
1. Firebase Console → Authentication → Users
2. 방금 가입한 이메일 확인 가능 ✅

---

## 🎯 다음: Firestore 샘플 데이터 추가

이제 퀘스트 데이터를 추가해봅시다!

### 1. Firebase Console → Firestore Database 접속

### 2. 컬렉션 시작 클릭

<img src="https://via.placeholder.com/600x300?text=Start+Collection" alt="컬렉션 시작" />

### 3. 컬렉션 ID 입력

1. **컬렉션 ID**: `quests` 입력
2. **다음** 클릭

### 4. 자동 ID로 문서 추가

1. **자동 ID** 선택 (기본값)
2. **만들기** 클릭

### 5. 필드 추가

아래 필드들을 추가합니다:

| 필드명 | 타입 | 값 |
|--------|------|-----|
| title | 문자열 | 하루 3끼 섭취 인증 |
| description | 문자열 | 식사 사진 3장을 인증해주세요 |
| rewardType | 문자열 | body |
| rewardAmount | 숫자 | 10 |
| type | 문자열 | daily |

<img src="https://via.placeholder.com/600x400?text=Add+Fields" alt="필드 추가" />

### 6. 저장

**저장** 버튼 클릭

### 7. 더 많은 퀘스트 추가

같은 방식으로 아래 데이터들도 추가합니다:

**퀘스트 2 (일일 미션)**
```
title: 30분 이상 운동
description: 운동 기록 앱 화면이나 사진을 인증해주세요
rewardType: body
rewardAmount: 30
type: daily
```

**퀘스트 3 (일일 미션)**
```
title: 하루 양치 3회 인증
description: 양치 인증샷 3장을 인증해주세요
rewardType: body
rewardAmount: 10
type: daily
```

**퀘스트 4 (이벤트 미션)**
```
title: [이벤트] 상점 제휴 상품 SNS 공유
description: 마음에 드는 상품을 SNS에 공유하고 링크를 인증하세요
rewardType: appearance
rewardAmount: 100
type: event
```

**퀘스트 5 (이벤트 미션)**
```
title: [구매 인증] 스타일 제품 구매
description: 상점의 패션/뷰티 제품 구매 영수증을 인증하세요
rewardType: appearance
rewardAmount: 300
type: event
```

---

## ✅ 최종 체크리스트

- [ ] Google 계정 준비 완료
- [ ] Firebase 프로젝트 생성 완료
- [ ] Authentication (이메일/비밀번호) 활성화
- [ ] Firestore Database 생성 (테스트 모드)
- [ ] Storage 활성화
- [ ] 웹 앱 등록 완료
- [ ] .env 파일 생성 및 설정값 입력
- [ ] `npm install` 실행
- [ ] `npm run dev` 실행 및 로컬에서 작동 확인
- [ ] 테스트 계정 생성 및 로그인 성공
- [ ] Firebase Console에서 Users 확인
- [ ] quests 컬렉션 및 샘플 데이터 추가

---

## 🆘 문제 해결

### "apiKey 없음" 또는 "Firebase config 오류"
**원인**: .env 파일이 제대로 설정되지 않음
**해결**:
1. .env 파일이 프로젝트 루트에 있는지 확인
2. VITE_ prefix가 있는지 확인
3. 개발 서버 재시작 (`npm run dev`)

### "Permission denied" 또는 "Missing permission"
**원인**: Firestore/Storage 보안 규칙 문제
**해결**:
1. Firebase Console → Firestore → Rules 탭
2. 아래 규칙으로 변경:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```
3. **게시** 클릭

### 이미지 업로드 실패
**원인**: Storage 보안 규칙 문제
**해결**:
1. Firebase Console → Storage → Rules 탭
2. 아래 규칙으로 변경:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```
3. **게시** 클릭

### 회원가입 후 데이터가 Firestore에 안 보임
**원인**: 서브컬렉션이 비어있으면 표시 안 됨 (정상)
**확인 방법**:
1. Firebase Console → Authentication → Users
2. 방금 가입한 UID 확인
3. 그 UID로 Firestore에서 문서 조회

---

## 📚 더 알아보기

- **Firebase 공식 문서**: https://firebase.google.com/docs
- **Firestore 가이드**: https://firebase.google.com/docs/firestore
- **Firebase Auth**: https://firebase.google.com/docs/auth

---

축하합니다! 🎉 이제 완전한 Firebase 설정이 완료되었습니다!

덕클을 즐겨보세요! 💜
