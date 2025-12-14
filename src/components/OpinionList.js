'use client';
import React from 'react';

export default function OpinionList({ opinions, onDeleteOpinion }) {

  if (!opinions.length) {
    return (
      <div className="font-mono p-4 text-gray-500">
        No opinions yet.
      </div>
    );
  }

  const sortedOpinions = [...opinions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="border font-mono p-4 m-4 rounded-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Reader Opinions</h2>
      <div className="space-y-4">
        {sortedOpinions.map(op => (
          <div key={op.id} className="border p-3 rounded-md bg-white shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-800">{op.bookTitle || 'Unknown Book'}</h3>
              <span className="text-gray-500 text-sm">{new Date(op.date).toLocaleDateString()}</span>
            </div>
            <p className="text-sm text-gray-700 mb-1"><strong>Reader:</strong> {op.readerName}</p>
            <p className="text-sm text-gray-700 mb-1"><strong>Recommendation:</strong> {op.wouldRecommend === 'yes' ? 'Yes' : op.wouldRecommend === 'no' ? 'No' : 'Maybe'}</p>
            <p className="text-gray-700 mb-1"><strong>Strengths:</strong> {op.strengths}</p>
            {op.weaknesses && <p className="text-gray-700 mb-1"><strong>Weaknesses:</strong> {op.weaknesses}</p>}
            <p className="text-gray-700 mb-2"><strong>Target audience:</strong> {op.targetAudience.charAt(0).toUpperCase() + op.targetAudience.slice(1)}</p>

            <button
              onClick={() => onDeleteOpinion(op.id)}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
