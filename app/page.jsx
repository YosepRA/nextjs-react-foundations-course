import React from 'react';

import LikeButton from './like-button.jsx';

function Header({ title }) {
  return <h1 className="display-3">{title ? title : 'Default title'}</h1>;
}

function HomePage() {
  const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

  return (
    <div>
      <Header title="NextJS React Foundations Course" />

      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <LikeButton />
    </div>
  );
}

export default HomePage;
