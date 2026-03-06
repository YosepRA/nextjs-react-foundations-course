'use client';

import React, { useState } from 'react';

const LikeButton = function LikeButtonComponent(props) {
  const [likes, setLikes] = useState(0);

  const handleLikeClick = () => {
    setLikes((l) => l + 1);
  };

  return (
    <button type="button" onClick={handleLikeClick}>
      Like: {likes}
    </button>
  );
};

export default LikeButton;
