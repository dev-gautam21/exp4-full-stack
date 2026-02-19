function CardComponent({ title, children }) {
  return (
    <div className="card">
      {title && <h5 className="card-title">{title}</h5>}
      {children}
    </div>
  );
}

export default CardComponent;
