function Card({ emoji, titulo, descricao }) {
  return (
    <article className="card">
      <h2 className="card__titulo">{titulo}</h2>
      <p className="card__descricao">{descricao}</p>
    </article>
  );
}

export default Card;