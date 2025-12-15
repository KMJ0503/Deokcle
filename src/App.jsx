// ❌ 이 부분 제거:
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from './services/firebaseConfig';
// import { getUserData } from './services/firebaseService';

// ✅ 이것으로 변경:

import { useState, useEffect } from "react";
import { getUserData } from "./services/firebaseService";
import Navigation from "./components/Navigation";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/Home";
import MyPage from "./components/MyPage";
import Matching from "./components/Matching";
import Store from "./components/Store";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [authMode, setAuthMode] = useState("signin");
  const [loading, setLoading] = useState(true);

  // 로컬 스토리지에서 사용자 복원
  useEffect(() => {
    const savedUserId = localStorage.getItem("currentUserId");
    if (savedUserId) {
      const user = {
        uid: savedUserId,
        email: localStorage.getItem("currentUserEmail"),
      };
      setCurrentUser(user);

      getUserData(savedUserId).then((data) => {
        setUserData(data);
      });
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-lg font-semibold">로딩 중...</div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500">
        {authMode === "signin" ? (
          <SignIn onSwitchToSignUp={() => setAuthMode("signup")} />
        ) : (
          <SignUp
            onSignUpSuccess={() => {
              setAuthMode("signin");
            }}
            onSwitchToSignIn={() => setAuthMode("signin")}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto">
        {activeTab === "home" && (
          <Home currentUser={currentUser} userData={userData} />
        )}
        {activeTab === "mypage" && (
          <MyPage
            currentUser={currentUser}
            userData={userData}
            setUserData={setUserData}
          />
        )}
        {activeTab === "matching" && (
          <Matching currentUser={currentUser} userData={userData} />
        )}
        {activeTab === "store" && (
          <Store
            currentUser={currentUser}
            userData={userData}
            setUserData={setUserData}
          />
        )}
      </div>

      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
    </div>
  );
}
