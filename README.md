# 🎯 덕클 (Deokcle) - MVP 2.0

**자기 성장형 매칭 앱**

## 📌 프로젝트 개요

덕클은 사용자가 건강한 생활 습관을 형성하면서 동시에 이상형을 만날 수 있는 혁신적인 매칭 애플리케이션입니다.

### ✨ 핵심 기능

- 🎯 **퀘스트 시스템**: 일일 미션과 이벤트 미션을 통해 포인트 획득
- 💪 **아바타 성장**: 체형 포인트를 모아 아바타를 표준 체형으로 성장
- 💝 **매칭 & 메시지**: 표준 체형 아바타끼리만 매칭 및 채팅 가능
- 🛍️ **성장 상점**: 외형 포인트로 아바타 아이템 구매
- 👥 **사용자 맞춤**: 성별 기반 반대 성별 매칭 시스템

---

## 🚀 시작하기

### 1️⃣ 설치

```bash
# 1. 프로젝트 폴더로 이동
cd Deokcle-MVP

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
# .env.example을 참고하여 .env 파일 생성
cp .env.example .env

# .env 파일에 Firebase 설정값 입력
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
# ... (나머지 설정값)
```

### 2️⃣ Firebase 설정

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. 새 프로젝트 생성
3. Authentication 활성화 (이메일/비밀번호)
4. Firestore Database 생성 (테스트 모드)
5. Storage 활성화
6. 프로젝트 설정에서 웹 앱 추가 후 설정값 복사
7. `.env` 파일에 설정값 입력

### 3️⃣ Firestore 초기 데이터 설정

Firebase Console의 Firestore에서 다음과 같이 컬렉션을 생성하세요:

#### `quests` 컬렉션 (예시 문서들)

**Document 1: 일일 미션**
```json
{
  "title": "하루 3끼 섭취 인증",
  "description": "식사 사진 3장을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 10,
  "type": "daily"
}
```

**Document 2: 일일 미션**
```json
{
  "title": "30분 이상 운동",
  "description": "운동 기록 앱 화면이나 사진을 인증해주세요",
  "rewardType": "body",
  "rewardAmount": 30,
  "type": "daily"
}
```

**Document 3: 이벤트 미션**
```json
{
  "title": "[이벤트] 상점 제휴 상품 SNS 공유",
  "description": "마음에 드는 상품을 SNS에 공유하고 링크를 인증하세요",
  "rewardType": "appearance",
  "rewardAmount": 100,
  "type": "event"
}
```

### 4️⃣ 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

---

## 📁 프로젝트 구조

```
Deokcle-MVP/
├── src/
│   ├── components/
│   │   ├── SignIn.jsx           # 로그인
│   │   ├── SignUp.jsx           # 회원가입
│   │   ├── Navigation.jsx       # 하단 네비게이션
│   │   ├── Home.jsx             # 퀘스트 탭
│   │   ├── QuestUpload.jsx      # 퀘스트 인증
│   │   ├── MyPage.jsx           # 마이페이지
│   │   ├── Matching.jsx         # 매칭 탭
│   │   ├── LockedScreen.jsx     # 잠금 화면
│   │   └── Store.jsx            # 상점 탭
│   ├── services/
│   │   ├── firebaseConfig.js    # Firebase 초기화
│   │   └── firebaseService.js   # Firebase 비즈니스 로직
│   ├── App.jsx                  # 메인 앱
│   ├── main.jsx                 # 진입점
│   └── index.css                # Tailwind CSS
├── public/
│   └── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env.example
```

---

## 🔄 사용자 플로우

### 1️⃣ 회원가입 & 로그인
```
SignUp/SignIn → Firebase Auth → Firestore users 컬렉션 생성
```

### 2️⃣ �에스트 완료
```
Home 탭 → 퀘스트 선택 → QuestUpload → 사진 업로드
→ Firebase Storage 저장 → Firestore 기록 저장 → 포인트 추가
```

### 3️⃣ 아바타 성장
```
MyPage 탭 → "표준 체형 성장 버튼" 클릭 
→ 500P 소비 → bodyType = 'standard' → matchingUnlocked = true
```

### 4️⃣ 매칭 시작
```
Matching 탭 → 표준 체형 반대 성별 사용자 조회 
→ 카드 스와이프 (Like/Pass) → 매칭 저장
```

### 5️⃣ 상점에서 아이템 구매
```
Store 탭 → 아이템 선택 → 외형 포인트 소비 
→ 아바타 equippedItems 업데이트 → MyPage에서 확인
```

---

## 🔐 Firestore 데이터 구조

### users 컬렉션
```
users/{uid}
├── email: string
├── nickname: string
├── gender: 'male' | 'female'
├── matchingUnlocked: boolean
├── points
│   ├── body: number
│   └── appearance: number
├── avatar
│   ├── bodyType: 'overweight' | 'underweight' | 'standard'
│   └── equippedItems
│       ├── hair: string | null
│       ├── outfit: string | null
│       └── accessory: string | null
├── isSubscribed: boolean
├── createdAt: timestamp

// 서브컬렉션: completedQuests
users/{uid}/completedQuests/{docId}
├── questId: string
├── imageUrl: string
├── rewardType: 'body' | 'appearance'
├── rewardAmount: number
├── completedAt: timestamp
└── status: 'pending' | 'approved'
```

### quests 컬렉션
```
quests/{docId}
├── title: string
├── description: string
├── rewardType: 'body' | 'appearance'
├── rewardAmount: number
└── type: 'daily' | 'event'
```

### matches 컬렉션
```
matches/{matchId}
├── users: [uid1, uid2]
├── createdAt: timestamp

// 서브컬렉션: messages
matches/{matchId}/messages/{docId}
├── senderId: string
├── message: string
└── createdAt: timestamp
```

---

## 🎨 기술 스택

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **State Management**: React Hooks
- **Build Tool**: Vite
- **Styling**: Tailwind CSS

---

## 📱 주요 컴포넌트 설명

### firebaseService.js - 핵심 로직

**포인트 추가 (증분 업데이트)**
```javascript
export const addBodyPoints = async (uid, amount) => {
  await updateDoc(doc(db, 'users', uid), {
    'points.body': increment(amount),
  });
};
```

**아바타 성장 (다중 필드 업데이트)**
```javascript
export const growAvatarToStandard = async (uid) => {
  await updateDoc(doc(db, 'users', uid), {
    'avatar.bodyType': 'standard',
    'points.body': increment(-500),
    matchingUnlocked: true,
  });
};
```

**매칭 가능한 사용자 조회 (복합 쿼리)**
```javascript
export const getAvailableMatches = async (currentUserGender) => {
  const oppositeGender = currentUserGender === 'male' ? 'female' : 'male';
  const q = query(
    collection(db, 'users'),
    where('avatar.bodyType', '==', 'standard'),
    where('gender', '==', oppositeGender),
    where('matchingUnlocked', '==', true)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
```

---

## 🚀 배포

### Vercel에 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 환경 변수 설정
# Vercel Dashboard → Settings → Environment Variables
# VITE_FIREBASE_* 추가
```

---

## 📝 라이선스

MIT

---

## 👨‍💻 개발자

**React & Firebase 전문가**

---

## 🐛 문제 해결

### 이미지 업로드 안 됨
- Firebase Storage Rules 확인
```
allow write: if request.auth != null;
allow read: if request.auth != null;
```

### 사용자 데이터 로드 안 됨
- Firestore Rules 확인 (기본값: 모두 차단)
```
match /databases/{database}/documents {
  match /{document=**} {
    allow read, write: if request.auth != null;
  }
}
```

### 환경 변수 인식 안 됨
- `.env` 파일이 `VITE_` prefix로 시작하는지 확인
- 개발 서버 재시작 (`npm run dev`)

---

## 📞 지원

문제가 발생하면 GitHub Issues를 통해 보고해주세요!
