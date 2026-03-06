const app = document.getElementById('app');
const root = ReactDOM.createRoot(app);

function Header({ title }) {
  return <h1 className="display-3">{title ? title : 'Default title'}</h1>;
}

function HomePage() {
  const [likes, setLikes] = React.useState(0);

  const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

  const handleLikeClick = () => {
    setLikes((l) => l + 1);
  };

  return (
    <div>
      <Header title="NextJS React Foundations Course" />

      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleLikeClick}
      >
        Likes: {likes}
      </button>
    </div>
  );
}

root.render(<HomePage />);
