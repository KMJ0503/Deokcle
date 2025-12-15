import { growAvatarToStandard } from '../services/firebaseService';
import { useState } from 'react';

export default function MyPage({ currentUser, userData, setUserData }) {
  const [loading, setLoading] = useState(false);

  const handleGrowAvatar = async () => {
    if (userData.points.body < 500) {
      alert(
        `체형 포인트가 부족합니다\n필요: 500P\n보유: ${userData.points.body}P`
      );
      return;
    }

    if (
      !window.confirm(
        '500P를 소비하여 표준 체형으로 성장하시겠습니까?'
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      await growAvatarToStandard(currentUser.uid);
      setUserData({
        ...userData,
        avatar: { ...userData.avatar, bodyType: 'standard' },
        points: { ...userData.points, body: userData.points.body - 500 },
        matchingUnlocked: true,
      });
      alert('🎉 축하합니다!\n아바타가 표준 체형으로 성장했습니다!\n이제 매칭을 시작할 수 있습니다!');
    } catch (error) {
      alert('오류 발생: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const getAvatarEmoji = () => {
    if (userData.avatar.bodyType === 'overweight') return '🤗';
    if (userData.avatar.bodyType === 'underweight') return '🧘';
    return '😊';
  };

  return (
    <div className="p-4 pt-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">마이페이지</h1>

      {/* 프로필 카드 */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="text-center mb-4">
          <div className="text-7xl mb-3">{getAvatarEmoji()}</div>
          <h2 className="text-xl font-bold text-gray-800">{userData.nickname}</h2>
          <p className="text-sm text-gray-600 mt-1">
            {userData.gender === 'male' ? '👨 남성' : '👩 여성'} •{' '}
            {userData.avatar.bodyType === 'overweight'
              ? '비만 체형'
              : userData.avatar.bodyType === 'underweight'
              ? '마른 체형'
              : '표준 체형'}
          </p>
        </div>
      </div>

      {/* 포인트 현황 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-4 rounded-lg border border-purple-300">
          <p className="text-sm text-purple-700 font-semibold mb-1">체형 포인트</p>
          <p className="text-3xl font-bold text-purple-600">{userData.points.body}</p>
          <p className="text-xs text-purple-600 mt-1">아바타 성장 용</p>
        </div>
        <div className="bg-gradient-to-br from-pink-100 to-pink-200 p-4 rounded-lg border border-pink-300">
          <p className="text-sm text-pink-700 font-semibold mb-1">외형 포인트</p>
          <p className="text-3xl font-bold text-pink-600">{userData.points.appearance}</p>
          <p className="text-xs text-pink-600 mt-1">아이템 구매 용</p>
        </div>
      </div>

      {/* 성장 버튼 또는 완료 메시지 */}
      {userData.avatar.bodyType !== 'standard' && (
        <button
          onClick={handleGrowAvatar}
          disabled={loading || userData.points.body < 500}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 rounded-lg font-bold mb-6 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition text-lg"
        >
          {loading
            ? '처리 중...'
            : `표준 체형으로 성장하기 (필요: 500P)`}
        </button>
      )}

      {userData.avatar.bodyType === 'standard' && (
        <div className="bg-gradient-to-r from-green-100 to-green-50 border-2 border-green-500 p-4 rounded-lg mb-6">
          <p className="text-green-700 font-semibold text-lg">✓ 축하합니다!</p>
          <p className="text-sm text-green-600 mt-1">
            아바타가 표준 체형입니다. 이제 매칭과 메시지 기능을
            사용할 수 있습니다!
          </p>
        </div>
      )}

      {/* 장착된 아이템 */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="font-bold mb-4 text-gray-800">🎨 장착된 아이템</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <p className="text-sm text-gray-700">💇 헤어</p>
            <p className="text-sm font-semibold text-gray-800">
              {userData.avatar.equippedItems.hair || '기본 헤어'}
            </p>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-gray-200">
            <p className="text-sm text-gray-700">👗 의상</p>
            <p className="text-sm font-semibold text-gray-800">
              {userData.avatar.equippedItems.outfit || '기본 의상'}
            </p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-700">✨ 악세서리</p>
            <p className="text-sm font-semibold text-gray-800">
              {userData.avatar.equippedItems.accessory || '없음'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
