function Lista({ titulo, itens }) {
  return (
    <section className="lista">
      <h2>{titulo}</h2>
      <ul>
        {itens.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Lista;