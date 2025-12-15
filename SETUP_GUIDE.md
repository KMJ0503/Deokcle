# 🔧 Firebase 설정 상세 가이드

## 1️⃣ Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. **새 프로젝트** 클릭
3. 프로젝트 이름: `Deokcle` 입력
4. Google Analytics 활성화 선택 (선택사항)
5. **프로젝트 만들기** 클릭 → 프로젝트 생성 완료 대기

---

## 2️⃣ Authentication 설정

### 2-1. Authentication 활성화

1. 왼쪽 메뉴 → **Authentication** 클릭
2. **시작하기** 클릭
3. **이메일/비밀번호** 클릭
4. 활성화 토글 켜기
5. **저장**

### 2-2. 테스트 사용자 추가 (선택사항)

1. **Users** 탭
2. **사용자 추가** 클릭
3. 이메일: `test@example.com`
4. 비밀번호: `123456`
5. **사용자 추가** 클릭

---

## 3️⃣ Firestore Database 설정

### 3-1. Firestore 생성

1. 왼쪽 메뉴 → **Firestore Database** 클릭
2. **데이터베이스 만들기** 클릭
3. 데이터베이스 ID: 기본값 유지
4. 위치: 기본값 (또는 `asia-northeast1` 선택)
5. 보안 규칙: **테스트 모드** 선택 (개발용)
6. **만들기** 클릭

### 3-2. Firestore 보안 규칙 설정

1. **Rules** 탭 클릭
2. 아래 코드로 바꾸기:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 로그인한 사용자만 접근 가능
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // 선택사항: 세부 규칙
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    match /quests/{document=**} {
      allow read: if request.auth != null;
    }
  }
}
```

3. **게시** 클릭

### 3-3. quests 컬렉션 생성

1. **컬렉션 시작** 클릭
2. 컬렉션 ID: `quests`
3. **다음** 클릭
4. 문서 ID: **자동 ID** 선택
5. 아래 필드 추가:

```
{
  "title": "하루 3끼 섭취 인증",
  "description": "식사 사진 3장을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 10,
  "type": "daily"
}
```

6. **저장** 클릭
7. 비슷하게 다른 문서들도 추가

---

## 4️⃣ Storage 설정

### 4-1. Storage 활성화

1. 왼쪽 메뉴 → **Storage** 클릭
2. **시작하기** 클릭
3. 보안 규칙: **테스트 모드** 선택
4. 위치: 기본값 (또는 `asia-northeast1` 선택)
5. **완료** 클릭

### 4-2. Storage 보안 규칙 설정

1. **Rules** 탭 클릭
2. 아래 코드로 바꾸기:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // 로그인한 사용자만 파일 업로드/다운로드 가능
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. **게시** 클릭

---

## 5️⃣ 웹 앱 등록 및 설정값 복사

### 5-1. 웹 앱 등록

1. 프로젝트 페이지 → **프로젝트 설정** (⚙️ 아이콘)
2. **앱** 탭
3. **앱 추가** → **웹** 선택
4. 앱 이름: `Deokcle Web` 입력
5. **앱 등록** 클릭

### 5-2. Firebase 설정값 복사

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDxxx...", // 복사해서 .env에 붙여넣기
  authDomain: "deokcle-xxx.firebaseapp.com",
  projectId: "deokcle-xxx",
  storageBucket: "deokcle-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

---

## 6️⃣ .env 파일 설정

프로젝트 루트 폴더에 `.env` 파일 생성:

```env
VITE_FIREBASE_API_KEY=AIzaSyDxxx...
VITE_FIREBASE_AUTH_DOMAIN=deokcle-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=deokcle-xxx
VITE_FIREBASE_STORAGE_BUCKET=deokcle-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

---

## 7️⃣ Firestore 샘플 데이터 입력

### 일일 미션 3개

**Document 1**
```json
{
  "title": "하루 3끼 섭취 인증",
  "description": "식사 사진 3장을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 10,
  "type": "daily"
}
```

**Document 2**
```json
{
  "title": "30분 이상 운동",
  "description": "운동 기록 앱 화면이나 사진을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 30,
  "type": "daily"
}
```

**Document 3**
```json
{
  "title": "하루 양치 3회 인증",
  "description": "양치 인증샷 3장을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 10,
  "type": "daily"
}
```

### 이벤트 미션 2개

**Document 4**
```json
{
  "title": "[이벤트] 상점 제휴 상품 SNS 공유",
  "description": "마음에 드는 상품을 SNS에 공유하고 링크를 인증하세요",
  "rewardType": "appearance",
  "rewardAmount": 100,
  "type": "event"
}
```

**Document 5**
```json
{
  "title": "[구매 인증] 스타일 제품 구매",
  "description": "상점의 패션/뷰티 제품 구매 영수증을 인증하세요",
  "rewardType": "appearance",
  "rewardAmount": 300,
  "type": "event"
}
```

---

## 8️⃣ 로컬 개발 시작

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev

# 3. 브라우저에서 http://localhost:5173 접속
```

---

## ✅ 확인 사항

- [ ] Firebase 프로젝트 생성 완료
- [ ] Authentication (이메일/비밀번호) 활성화
- [ ] Firestore Database 생성 및 테스트 모드 설정
- [ ] quests 컬렉션 및 샘플 데이터 입력
- [ ] Storage 활성화 및 보안 규칙 설정
- [ ] 웹 앱 등록 및 설정값 복사
- [ ] .env 파일 생성 및 설정값 입력
- [ ] `npm install` 실행
- [ ] `npm run dev` 실행 및 로컬에서 작동 확인

---

## 🆘 문제 해결

### "Firebase app not initialized" 에러
- `.env` 파일 확인
- `VITE_` prefix로 시작하는지 확인
- 개발 서버 재시작

### "Permission denied" 에러
- Firestore 보안 규칙 확인
- Storage 보안 규칙 확인
- 콘솔에서 규칙이 제대로 저장되었는지 확인

### 이미지 업로드 실패
- Storage 활성화 확인
- Storage 보안 규칙 확인
- 파일 크기 확인 (10MB 이하)

---

## 📞 Firebase 문서 링크

- [Firebase Console](https://console.firebase.google.com/)
- [Firebase 문서](https://firebase.google.com/docs)
- [Firestore 문서](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
