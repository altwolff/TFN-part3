'use client';
export default function StarRating({ value, onChange }) {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
                <button
                    key={i}
                    type="button"
                    onClick={() => onChange(i)}
                    className={`text-2xl ${i <= value ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-500 transition-colors`}
                >
                    ★
                </button>
            ))}
        </div>
    );
}
