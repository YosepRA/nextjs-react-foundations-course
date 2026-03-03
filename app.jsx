const app = document.getElementById('app');
const root = ReactDOM.createRoot(app);

function Header({ title }) {
  return <h1>{title}</h1>;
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
    </div>
  );
}

root.render(<HomePage />);
