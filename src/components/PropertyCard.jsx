// 物件名・家賃・エリア・間取りを表示し、編集・削除操作を提供するカード
export function PropertyCard({ property, onEdit, onDelete }) {
  return (
    <div className="property-card">
      <h3 className="property-card__name">{property.name}</h3>
      <p className="property-card__rent">
        家賃: {property.rent.toLocaleString()} 円 / 月
      </p>
      <p className="property-card__area">エリア: {property.area}</p>
      <p className="property-card__layout">間取り: {property.layout}</p>

      <div className="property-card__actions">
        <button type="button" onClick={() => onEdit(property)}>
          編集
        </button>
        <button
          type="button"
          className="danger-button"
          onClick={() => onDelete(property)}
        >
          削除
        </button>
      </div>
    </div>
  )
}
