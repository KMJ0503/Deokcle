import { useState } from "react";
import { getUserData } from "../services/firebaseService";

export default function SignIn({ onSwitchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 로컬 스토리지에서 사용자 찾기
      const keys = Object.keys(localStorage);
      let foundUser = null;

      for (const key of keys) {
        if (key.startsWith("user_")) {
          const user = JSON.parse(localStorage.getItem(key));
          if (user.email === email) {
            // 비밀번호 확인 (실제 해싱은 생략, 데모용)
            const storedPassword = localStorage.getItem(`password_${user.uid}`);
            if (storedPassword === password) {
              foundUser = user;
              break;
            }
          }
        }
      }

      if (!foundUser) {
        setError("이메일이나 비밀번호가 잘못되었습니다");
        return;
      }

      // 로그인 성공
      localStorage.setItem("currentUserId", foundUser.uid);
      localStorage.setItem("currentUserEmail", foundUser.email);

      // 페이지 새로고침하여 App.jsx에서 인식하도록
      window.location.reload();
    } catch (error) {
      setError("로그인 실패: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-purple-600 mb-2">
          덕클
        </h1>
        <p className="text-center text-gray-600 mb-8">자기 성장형 매칭 앱</p>

        <form onSubmit={handleSignIn} className="space-y-4">
          <input
            type="email"
            placeholder="이메일"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          {error && (
            <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 transition"
          >
            {loading ? "로그인 중..." : "로그인"}
          </button>
        </form>

        <button
          onClick={onSwitchToSignUp}
          className="w-full mt-4 text-purple-600 hover:underline font-semibold"
        >
          계정이 없으신가요? 회원가입하기
        </button>
      </div>
    </div>
  );
}
