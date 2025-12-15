export default function Navigation({
  activeTab,
  setActiveTab,
  currentUser,
  setCurrentUser,
}) {
  const handleLogout = () => {
    if (window.confirm("로그아웃하시겠습니까?")) {
      localStorage.removeItem("currentUserId");
      localStorage.removeItem("currentUserEmail");
      setCurrentUser(null);
      window.location.reload();
    }
  };

  const tabs = [
    { id: "home", label: "퀘스트", icon: "📋" },
    { id: "mypage", label: "마이페이지", icon: "👤" },
    { id: "matching", label: "매칭", icon: "💝" },
    { id: "store", label: "상점", icon: "🛍️" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-4xl mx-auto flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-3 text-center transition ${
              activeTab === tab.id
                ? "text-purple-600 font-semibold border-t-2 border-purple-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <div className="text-xl">{tab.icon}</div>
            <div className="text-xs">{tab.label}</div>
          </button>
        ))}
        <button
          onClick={handleLogout}
          className="px-3 py-3 text-gray-600 hover:text-red-500 transition"
          title="로그아웃"
        >
          <div className="text-xl">🚪</div>
          <div className="text-xs">나가기</div>
        </button>
      </div>
    </div>
  );
}
