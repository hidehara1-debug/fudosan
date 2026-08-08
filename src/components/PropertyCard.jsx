// 物件名・家賃・エリアを表示するカード
export function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <h3 className="property-card__name">{property.name}</h3>
      <p className="property-card__rent">
        家賃: {property.rent.toLocaleString()} 円 / 月
      </p>
      <p className="property-card__area">エリア: {property.area}</p>
    </div>
  )
}
