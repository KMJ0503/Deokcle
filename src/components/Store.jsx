import { useState } from 'react';
import { purchaseAvatarItem } from '../services/firebaseService';

const AVATAR_ITEMS = [
  { id: 'hair_1', type: 'hair', name: '긴 금발', cost: 100, emoji: '👱‍♀️' },
  { id: 'hair_2', type: 'hair', name: '반묶음 검은머리', cost: 100, emoji: '🧎‍♀️' },
  { id: 'hair_3', type: 'hair', name: '숏컷 스타일', cost: 80, emoji: '💇' },
  { id: 'outfit_1', type: 'outfit', name: '따뜻한 니트', cost: 150, emoji: '🧶' },
  { id: 'outfit_2', type: 'outfit', name: '깔끔한 셔츠', cost: 150, emoji: '👔' },
  { id: 'outfit_3', type: 'outfit', name: '캐주얼 T셔츠', cost: 120, emoji: '👕' },
  { id: 'accessory_1', type: 'accessory', name: '선글라스', cost: 80, emoji: '🕶️' },
  { id: 'accessory_2', type: 'accessory', name: '목걸이', cost: 100, emoji: '📿' },
  { id: 'accessory_3', type: 'accessory', name: '귀걸이', cost: 90, emoji: '💎' },
];

export default function Store({ currentUser, userData, setUserData }) {
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState('all');

  const handlePurchase = async (item) => {
    if (userData.points.appearance < item.cost) {
      alert(
        `외형 포인트가 부족합니다\n필요: ${item.cost}P\n보유: ${userData.points.appearance}P`
      );
      return;
    }

    if (!window.confirm(`${item.name}을(를) ${item.cost}P에 구매하시겠습니까?`)) {
      return;
    }

    setLoading(true);
    try {
      await purchaseAvatarItem(currentUser.uid, item.id, item.type, item.cost);
      setUserData({
        ...userData,
        points: {
          ...userData.points,
          appearance: userData.points.appearance - item.cost,
        },
        avatar: {
          ...userData.avatar,
          equippedItems: {
            ...userData.avatar.equippedItems,
            [item.type]: item.name,
          },
        },
      });
      alert(`✓ ${item.name}을(를) 구매했습니다! 마이페이지에서 확인하세요.`);
    } catch (error) {
      alert('구매 실패: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const isItemEquipped = (item) => {
    return userData.avatar.equippedItems[item.type] === item.name;
  };

  const filteredItems =
    selectedType === 'all'
      ? AVATAR_ITEMS
      : AVATAR_ITEMS.filter((item) => item.type === selectedType);

  return (
    <div className="p-4 pt-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">🛍️ 성장 상점</h1>
      <p className="text-sm text-gray-600 mb-6">
        외형 포인트: <span className="font-bold text-pink-600">{userData.points.appearance}P</span>
      </p>

      {/* 카테고리 필터 */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedType('all')}
          className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition ${
            selectedType === 'all'
              ? 'bg-pink-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          전체
        </button>
        <button
          onClick={() => setSelectedType('hair')}
          className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition ${
            selectedType === 'hair'
              ? 'bg-pink-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          💇 헤어
        </button>
        <button
          onClick={() => setSelectedType('outfit')}
          className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition ${
            selectedType === 'outfit'
              ? 'bg-pink-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          👗 의상
        </button>
        <button
          onClick={() => setSelectedType('accessory')}
          className={`px-4 py-2 rounded-full whitespace-nowrap font-semibold transition ${
            selectedType === 'accessory'
              ? 'bg-pink-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          ✨ 악세서리
        </button>
      </div>

      {/* 아이템 그리드 */}
      <div className="grid grid-cols-2 gap-4">
        {filteredItems.map((item) => {
          const equipped = isItemEquipped(item);
          return (
            <div
              key={item.id}
              className={`p-4 rounded-lg shadow-md transition ${
                equipped
                  ? 'bg-gradient-to-br from-yellow-100 to-yellow-50 border-2 border-yellow-400'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <div className="text-3xl mb-2 text-center">{item.emoji}</div>
              <p className="font-semibold text-gray-800 text-sm text-center mb-1">
                {item.name}
              </p>
              <p className="text-pink-600 font-bold text-center mb-3">
                -{item.cost}P
              </p>
              <button
                onClick={() => handlePurchase(item)}
                disabled={loading || userData.points.appearance < item.cost || equipped}
                className={`w-full py-2 rounded-lg font-semibold text-sm transition ${
                  equipped
                    ? 'bg-yellow-300 text-gray-700 cursor-default'
                    : userData.points.appearance < item.cost
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-pink-600 text-white hover:bg-pink-700'
                }`}
              >
                {equipped ? '✓ 장착중' : '구매'}
              </button>
            </div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600">아이템이 없습니다</p>
        </div>
      )}
    </div>
  );
}
