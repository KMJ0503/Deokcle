import { useState } from "react";
import { createUserDocument } from "../services/firebaseService";

export default function SignUp({ onSignUpSuccess, onSwitchToSignIn }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
    nickname: "",
    gender: "male",
    bodyType: "overweight",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.passwordConfirm) {
      setError("비밀번호가 일치하지 않습니다");
      return;
    }

    if (formData.password.length < 6) {
      setError("비밀번호는 최소 6자 이상이어야 합니다");
      return;
    }

    if (formData.nickname.length < 2) {
      setError("닉네임은 최소 2자 이상이어야 합니다");
      return;
    }

    setLoading(true);
    try {
      // 간단한 UID 생성
      const uid = "user_" + Date.now();

      // 사용자 정보 저장
      await createUserDocument(
        uid,
        formData.email,
        formData.nickname,
        formData.gender,
        formData.bodyType
      );

      // 비밀번호 저장 (실제 앱에서는 해싱 필요)
      localStorage.setItem(`password_${uid}`, formData.password);

      alert("회원가입 성공! 로그인해주세요.");
      onSignUpSuccess();
    } catch (error) {
      setError("회원가입 실패: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-8">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-purple-600 mb-2">
          덕클
        </h1>
        <p className="text-center text-gray-600 mb-8">자기 성장형 매칭 앱</p>

        <form onSubmit={handleSignUp} className="space-y-3">
          <input
            type="email"
            name="email"
            placeholder="이메일"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="text"
            name="nickname"
            placeholder="닉네임"
            value={formData.nickname}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="male">남성</option>
            <option value="female">여성</option>
          </select>

          <select
            name="bodyType"
            value={formData.bodyType}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="overweight">비만 체형</option>
            <option value="underweight">마른 체형</option>
          </select>

          <input
            type="password"
            name="password"
            placeholder="비밀번호 (6자 이상)"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="password"
            name="passwordConfirm"
            placeholder="비밀번호 확인"
            value={formData.passwordConfirm}
            onChange={handleChange}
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
            {loading ? "가입 중..." : "회원가입"}
          </button>
        </form>

        <button
          onClick={onSwitchToSignIn}
          className="w-full mt-4 text-purple-600 hover:underline font-semibold"
        >
          이미 계정이 있으신가요? 로그인하기
        </button>
      </div>
    </div>
  );
}
