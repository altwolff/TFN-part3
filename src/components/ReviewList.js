'use client';

export default function ReviewList({ reviews = [] }) {
  if (!reviews || reviews.length === 0)
    return <p className="text-gray-500 font-mono m-4">No reviews yet.</p>;

  return (
    <div className="border font-mono p-4 m-4 rounded-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Book Reviews</h2>

      <div className="space-y-4">
        {reviews.map(r => {
          const rating = Math.max(0, Math.min(5, r.rating || 0));
          const filledStars = '★'.repeat(rating);
          const emptyStars = '☆'.repeat(5 - rating);

          return (
            <div
              key={r.id}
              className="border border-gray-400 p-3 rounded-md bg-white shadow-sm"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800">
                  {r.bookTitle || 'Unknown Book'}
                </h3>
                <div className="text-yellow-500 font-bold tracking-wide">
                  <span aria-hidden>{filledStars}{emptyStars}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-2">
                <span className="font-semibold">{r.userName}</span>{' '}
                {r.recommended && (
                  <span className="text-green-600 font-semibold">(Recommended)</span>
                )}
              </p>

              <p className="text-gray-700 mb-2 whitespace-pre-wrap">
                {r.reviewText}
              </p>

              {r.dateRead && (
                <p className="text-xs text-gray-500 italic">
                  Read on: {new Date(r.dateRead).toLocaleDateString()}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
