import { useState, useEffect } from 'react';
import { getAvailableMatches, saveMatch } from '../services/firebaseService';
import LockedScreen from './LockedScreen';

export default function Matching({ currentUser, userData }) {
  const [matches, setMatches] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const availableMatches = await getAvailableMatches(userData.gender);
        setMatches(availableMatches.filter((m) => m.id !== currentUser.uid));
      } catch (error) {
        console.error('매칭 사용자 조회 실패:', error);
      }
      setLoading(false);
    };

    if (userData.matchingUnlocked) {
      fetchMatches();
    } else {
      setLoading(false);
    }
  }, [currentUser.uid, userData.gender, userData.matchingUnlocked]);

  if (!userData.matchingUnlocked) {
    return <LockedScreen />;
  }

  if (loading) {
    return (
      <div className="text-center py-8">로딩 중...</div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="p-4 pt-6 pb-24 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">매칭 대상이 없습니다</h2>
          <p className="text-gray-600">나중에 다시 시도해주세요!</p>
        </div>
      </div>
    );
  }

  const currentMatch = matches[currentIndex];

  const handleLike = async () => {
    setLiking(true);
    try {
      await saveMatch(currentUser.uid, currentMatch.id);
      alert(`${currentMatch.nickname}님과 매칭되었습니다! 💝`);
      setCurrentIndex(currentIndex + 1);
    } catch (error) {
      alert('매칭 저장 실패: ' + error.message);
    } finally {
      setLiking(false);
    }
  };

  const handlePass = () => {
    setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="p-4 pt-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">💝 매칭</h1>

      {currentIndex < matches.length ? (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* 프로필 헤더 */}
          <div className="bg-gradient-to-r from-purple-500 via-purple-600 to-pink-500 p-8 text-center text-white">
            <div className="text-6xl mb-3">
              {currentMatch.avatar.bodyType === 'overweight'
                ? '🤗'
                : currentMatch.avatar.bodyType === 'underweight'
                ? '🧘'
                : '😊'}
            </div>
            <h2 className="text-2xl font-bold">{currentMatch.nickname}</h2>
            <p className="text-sm mt-2 opacity-90">
              {currentMatch.gender === 'male' ? '👨 남성' : '👩 여성'}
            </p>
          </div>

          {/* 정보 섹션 */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-semibold mb-3 text-gray-700">프로필 정보</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">체형</span>
                <span className="font-semibold text-gray-800">
                  {currentMatch.avatar.bodyType === 'overweight'
                    ? '비만 체형'
                    : currentMatch.avatar.bodyType === 'underweight'
                    ? '마른 체형'
                    : '표준 체형'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">가입일</span>
                <span className="font-semibold text-gray-800">
                  {currentMatch.createdAt
                    ? new Date(currentMatch.createdAt.seconds * 1000).toLocaleDateString()
                    : '-'}
                </span>
              </div>
            </div>
          </div>

          {/* 버튼 */}
          <div className="p-6 flex gap-3">
            <button
              onClick={handlePass}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
            >
              Pass 👋
            </button>
            <button
              onClick={handleLike}
              disabled={liking}
              className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 disabled:bg-gray-300 transition"
            >
              {liking ? 'Like 중...' : 'Like ❤️'}
            </button>
          </div>

          {/* 진행 상황 */}
          <div className="px-6 pb-6 text-center text-sm text-gray-600">
            {currentIndex + 1} / {matches.length}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-xl font-semibold text-gray-600 mb-4">
            모든 프로필을 확인했습니다! 🎉
          </p>
          <button
            onClick={() => setCurrentIndex(0)}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            처음부터 다시 보기
          </button>
        </div>
      )}
    </div>
  );
}
