import { useState } from 'react';
import {
  uploadQuestProof,
  saveQuestCompletion,
  addBodyPoints,
  addAppearancePoints,
} from '../services/firebaseService';

export default function QuestUpload({ quest, currentUser, onBack, onComplete }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
      
      // 이미지 미리보기
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('사진을 선택해주세요');
      return;
    }

    setUploading(true);
    try {
      // 1. 사진 업로드
      const imageUrl = await uploadQuestProof(currentUser.uid, quest.id, file);

      // 2. 인증 기록 저장
      await saveQuestCompletion(
        currentUser.uid,
        quest.id,
        imageUrl,
        quest.rewardType,
        quest.rewardAmount
      );

      // 3. 포인트 추가
      if (quest.rewardType === 'body') {
        await addBodyPoints(currentUser.uid, quest.rewardAmount);
      } else if (quest.rewardType === 'appearance') {
        await addAppearancePoints(currentUser.uid, quest.rewardAmount);
      }

      // 성공 메시지
      alert(
        `퀘스트 완료! +${quest.rewardAmount}P ${
          quest.rewardType === 'body' ? '(체형 포인트)' : '(외형 포인트)'
        }`
      );
      onComplete();
    } catch (error) {
      setError(error.message || '업로드 실패');
      console.error('업로드 실패:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-4 pt-6 pb-24">
      <button
        onClick={onBack}
        className="text-purple-600 mb-4 font-semibold hover:text-purple-700 transition"
      >
        ← 돌아가기
      </button>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-2">{quest.title}</h2>
        <p className="text-gray-600 mb-2">{quest.description}</p>
        <p className="text-purple-600 font-semibold mb-6">보상: +{quest.rewardAmount}P</p>

        {/* 이미지 미리보기 */}
        {preview && (
          <div className="mb-6">
            <img
              src={preview}
              alt="preview"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
        )}

        {/* 파일 입력 */}
        <div className="mb-6">
          <label className="block mb-3 font-semibold text-gray-700">📸 사진 선택</label>
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="block border-2 border-dashed border-gray-300 p-6 rounded-lg cursor-pointer text-center hover:border-purple-400 transition"
            >
              {file ? (
                <div>
                  <p className="text-sm text-green-600 font-semibold">✓ {file.name}</p>
                  <p className="text-xs text-gray-500 mt-1">다시 선택하려면 클릭</p>
                </div>
              ) : (
                <div>
                  <p className="text-2xl mb-2">📷</p>
                  <p className="text-sm text-gray-600">사진을 선택해주세요</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* 업로드 버튼 */}
        <button
          onClick={handleUpload}
          disabled={uploading || !file}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          {uploading ? '업로드 중...' : `인증 완료 (+${quest.rewardAmount}P)`}
        </button>
      </div>
    </div>
  );
}
