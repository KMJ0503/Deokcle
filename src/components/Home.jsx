import { useState, useEffect } from 'react';
import { getQuests, getCompletedQuests } from '../services/firebaseService';
import QuestUpload from './QuestUpload';

export default function Home({ currentUser, userData }) {
  const [quests, setQuests] = useState([]);
  const [completedQuests, setCompletedQuests] = useState([]);
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const questsData = await getQuests();
        setQuests(questsData);

        const completedData = await getCompletedQuests(currentUser.uid);
        setCompletedQuests(completedData);
      } catch (error) {
        console.error('데이터 로드 실패:', error);
      }
      setLoading(false);
    };

    fetchData();
  }, [currentUser.uid]);

  if (loading) {
    return <div className="text-center py-8">로딩 중...</div>;
  }

  const dailyQuests = quests.filter((q) => q.type === 'daily');
  const eventQuests = quests.filter((q) => q.type === 'event');

  const isQuestCompleted = (questId) => {
    return completedQuests.some((cq) => cq.questId === questId);
  };

  if (selectedQuest) {
    return (
      <QuestUpload
        quest={selectedQuest}
        currentUser={currentUser}
        onBack={() => setSelectedQuest(null)}
        onComplete={() => {
          setSelectedQuest(null);
          window.location.reload();
        }}
      />
    );
  }

  return (
    <div className="p-4 pt-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">퀘스트</h1>
      <p className="text-sm text-gray-600 mb-6">미션을 완료하고 포인트를 획득하세요!</p>

      {/* 일일 미션 */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-purple-600 mb-4">📅 일일 미션</h2>
        <div className="space-y-3">
          {dailyQuests.length > 0 ? (
            dailyQuests.map((quest) => {
              const completed = isQuestCompleted(quest.id);
              return (
                <div
                  key={quest.id}
                  className={`p-4 rounded-lg shadow-sm border-l-4 ${
                    completed
                      ? 'bg-gray-100 border-gray-400'
                      : 'bg-white border-purple-500'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{quest.title}</h3>
                      <p className="text-sm text-gray-600">{quest.description}</p>
                    </div>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-2">
                      +{quest.rewardAmount}P
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedQuest(quest)}
                    disabled={completed}
                    className={`w-full mt-3 py-2 rounded-lg font-semibold transition ${
                      completed
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {completed ? '✓ 완료됨' : '인증하기'}
                  </button>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 text-center py-4">일일 미션이 없습니다</p>
          )}
        </div>
      </div>

      {/* 이벤트 미션 */}
      <div>
        <h2 className="text-lg font-semibold text-pink-600 mb-4">🎉 이벤트 미션</h2>
        <div className="space-y-3">
          {eventQuests.length > 0 ? (
            eventQuests.map((quest) => {
              const completed = isQuestCompleted(quest.id);
              return (
                <div
                  key={quest.id}
                  className={`p-4 rounded-lg shadow-sm border-l-4 ${
                    completed
                      ? 'bg-gray-100 border-gray-400'
                      : 'bg-white border-pink-500'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{quest.title}</h3>
                      <p className="text-sm text-gray-600">{quest.description}</p>
                    </div>
                    <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-2">
                      +{quest.rewardAmount}P
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedQuest(quest)}
                    disabled={completed}
                    className={`w-full mt-3 py-2 rounded-lg font-semibold transition ${
                      completed
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-pink-600 text-white hover:bg-pink-700'
                    }`}
                  >
                    {completed ? '✓ 완료됨' : '인증하기'}
                  </button>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 text-center py-4">이벤트 미션이 없습니다</p>
          )}
        </div>
      </div>
    </div>
  );
}
