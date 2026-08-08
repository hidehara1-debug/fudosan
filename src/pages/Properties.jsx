import { useAuth } from '../contexts/AuthContext'
import { PropertyCard } from '../components/PropertyCard'
import { dummyProperties } from '../data/dummyProperties'

export function Properties() {
  const { user, signOut } = useAuth()

  return (
    <div className="page properties-page">
      <header className="properties-header">
        <div>
          <h1>物件一覧</h1>
          <p className="properties-header__user">{user?.email} でログイン中</p>
        </div>
        <button type="button" onClick={signOut} className="logout-button">
          ログアウト
        </button>
      </header>

      <div className="property-list">
        {dummyProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  )
}
