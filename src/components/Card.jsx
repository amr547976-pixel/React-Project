const Card = ({product, children: [child1, ...ch]}) => {
  return (
    <div className="card h-100">
      {child1}
      <div className="card-body d-flex flex-column justify-content-between align-items-start w-100">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted mb-3">
        </p>
        {ch}
      </div>
    </div>
  )
}

export default Card