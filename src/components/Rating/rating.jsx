// StarsRating.js
import React, { useEffect  , useState } from 'react';

const StarRating = ({ storageKey }) => {
  const [rating, setRating] = useState(0);

  // استرجاع التقييم من localStorage عند تحميل المكون
  useEffect(() => {
    const storedRating = localStorage.getItem(storageKey);
    if (storedRating) {
      setRating(Number(storedRating));
    }
  }, [storageKey]);

  // دالة لتحديث التقييم وتخزينه في localStorage
  const handleRating = (value) => {
    setRating(value);
    localStorage.setItem(storageKey, value);
  };

  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleRating(star)}
          style={{ cursor: 'pointer', fontSize: '24px', color: star <= rating ? 'gold' : 'gray' }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
