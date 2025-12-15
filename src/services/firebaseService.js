// ============ 로컬 저장소 유틸리티 ============

// 사용자 저장
export const createUserDocument = async (
  uid,
  email,
  nickname,
  gender,
  bodyType
) => {
  const userData = {
    uid,
    email,
    nickname,
    gender,
    matchingUnlocked: false,
    points: {
      body: 0,
      appearance: 0,
    },
    avatar: {
      bodyType: bodyType,
      equippedItems: {
        hair: null,
        outfit: null,
        accessory: null,
      },
    },
    isSubscribed: false,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(`user_${uid}`, JSON.stringify(userData));
};

// 사용자 정보 조회
export const getUserData = async (uid) => {
  const data = localStorage.getItem(`user_${uid}`);
  return data ? JSON.parse(data) : null;
};

// 사용자 정보 업데이트
export const updateUserData = async (uid, updates) => {
  const userData = await getUserData(uid);
  if (userData) {
    const merged = { ...userData, ...updates };
    localStorage.setItem(`user_${uid}`, JSON.stringify(merged));
  }
};

// ============ 포인트 시스템 ============

export const addBodyPoints = async (uid, amount) => {
  const userData = await getUserData(uid);
  if (userData) {
    userData.points.body += amount;
    await updateUserData(uid, { points: userData.points });
  }
};

export const addAppearancePoints = async (uid, amount) => {
  const userData = await getUserData(uid);
  if (userData) {
    userData.points.appearance += amount;
    await updateUserData(uid, { points: userData.points });
  }
};

// ============ 아바타 성장 ============

export const growAvatarToStandard = async (uid) => {
  const userData = await getUserData(uid);
  if (userData && userData.points.body >= 500) {
    userData.avatar.bodyType = "standard";
    userData.points.body -= 500;
    userData.matchingUnlocked = true;
    await updateUserData(uid, {
      avatar: userData.avatar,
      points: userData.points,
      matchingUnlocked: true,
    });
  } else {
    throw new Error("포인트가 부족합니다");
  }
};

// ============ 퀘스트 시스템 ============

// 하드코딩된 퀘스트 데이터
const QUESTS_DATA = [
  {
    id: "quest_1",
    title: "하루 3끼 섭취 인증",
    description: "식사 사진 3장을 인증해주세요",
    rewardType: "body",
    rewardAmount: 10,
    type: "daily",
  },
  {
    id: "quest_2",
    title: "30분 이상 운동",
    description: "운동 기록 앱 화면이나 사진을 인증해주세요",
    rewardType: "body",
    rewardAmount: 30,
    type: "daily",
  },
  {
    id: "quest_3",
    title: "하루 양치 3회 인증",
    description: "양치 인증샷 3장을 인증해주세요",
    rewardType: "body",
    rewardAmount: 10,
    type: "daily",
  },
  {
    id: "quest_4",
    title: "[이벤트] 상점 제휴 상품 SNS 공유",
    description: "마음에 드는 상품을 SNS에 공유하고 링크를 인증하세요",
    rewardType: "appearance",
    rewardAmount: 100,
    type: "event",
  },
  {
    id: "quest_5",
    title: "[구매 인증] 스타일 제품 구매",
    description: "상점의 패션/뷰티 제품 구매 영수증을 인증하세요",
    rewardType: "appearance",
    rewardAmount: 300,
    type: "event",
  },
];

export const getQuests = async () => {
  return QUESTS_DATA;
};

// 완료된 퀘스트 조회
export const getCompletedQuests = async (uid) => {
  const completed = localStorage.getItem(`completed_quests_${uid}`);
  return completed ? JSON.parse(completed) : [];
};

// 퀘스트 완료 기록 저장
export const saveQuestCompletion = async (
  uid,
  questId,
  imageUrl,
  rewardType,
  rewardAmount
) => {
  const completed = await getCompletedQuests(uid);
  completed.push({
    questId,
    imageUrl,
    rewardType,
    rewardAmount,
    completedAt: new Date().toISOString(),
    status: "approved",
  });
  localStorage.setItem(`completed_quests_${uid}`, JSON.stringify(completed));
};

// ============ ImgBB 이미지 업로드 ============

export const uploadQuestProof = async (uid, questId, file) => {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("key", import.meta.env.VITE_IMGBB_API_KEY);

  try {
    const response = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`업로드 실패: ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error?.message || "업로드 실패");
    }

    return data.data.image.url;
  } catch (error) {
    console.error("이미지 업로드 실패:", error);
    throw error;
  }
};

// ============ 매칭 시스템 ============

// 모든 사용자 조회
export const getAllUsers = async () => {
  const keys = Object.keys(localStorage);
  const users = [];
  for (const key of keys) {
    if (key.startsWith("user_")) {
      const user = JSON.parse(localStorage.getItem(key));
      users.push(user);
    }
  }
  return users;
};

// 매칭 가능한 사용자 조회
export const getAvailableMatches = async (currentUserGender) => {
  const allUsers = await getAllUsers();
  const oppositeGender = currentUserGender === "male" ? "female" : "male";

  return allUsers.filter(
    (user) =>
      user.avatar.bodyType === "standard" &&
      user.gender === oppositeGender &&
      user.matchingUnlocked === true
  );
};

// 매칭 저장
export const saveMatch = async (userId1, userId2) => {
  const matchId = [userId1, userId2].sort().join("_");
  const matches = JSON.parse(localStorage.getItem("matches") || "[]");

  if (!matches.find((m) => m.id === matchId)) {
    matches.push({
      id: matchId,
      users: [userId1, userId2],
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("matches", JSON.stringify(matches));
  }
};

// ============ 상점 ============

export const purchaseAvatarItem = async (uid, itemId, itemType, cost) => {
  const userData = await getUserData(uid);
  if (!userData) throw new Error("사용자를 찾을 수 없습니다");
  if (userData.points.appearance < cost) {
    throw new Error("외형 포인트가 부족합니다");
  }

  userData.points.appearance -= cost;
  userData.avatar.equippedItems[itemType] = itemId;

  await updateUserData(uid, {
    points: userData.points,
    avatar: userData.avatar,
  });
};
