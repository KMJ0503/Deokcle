export default function LockedScreen() {
  return (
    <div className="p-4 pt-6 pb-24 flex flex-col items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-7xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">기능이 잠겨있습니다</h2>
        <p className="text-gray-600 text-lg mb-6 max-w-sm">
          퀘스트를 완료하고 아바타를 표준 체형으로 성장시켜주세요!
        </p>
        <div className="bg-purple-100 border-l-4 border-purple-600 p-4 rounded-lg text-left">
          <p className="font-semibold text-purple-800 mb-2">성장하기</p>
          <ol className="text-sm text-purple-700 space-y-1">
            <li>1. 📋 퀨스트 탭에서 미션을 완료하세요</li>
            <li>2. 💪 체형 포인트를 모아주세요</li>
            <li>3. 👤 마이페이지에서 표준 체형으로 성장하세요</li>
            <li>4. 💝 이 기능을 이용할 수 있습니다!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
