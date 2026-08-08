import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { PropertyCard } from '../components/PropertyCard'
import { PropertyForm } from '../components/PropertyForm'
import {
  createProperty,
  deleteProperty,
  fetchProperties,
  updateProperty,
} from '../lib/propertiesApi'

export function Properties() {
  const { user, signOut } = useAuth()

  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  // 編集中の物件（nullなら新規登録フォームを表示）
  const [editingProperty, setEditingProperty] = useState(null)

  const loadProperties = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchProperties()
      setProperties(data)
    } catch {
      setError('物件一覧の取得に失敗しました。')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProperties()
  }, [loadProperties])

  const handleCreate = async (values) => {
    setSubmitting(true)
    try {
      await createProperty({ ...values, userId: user.id })
      await loadProperties()
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdate = async (values) => {
    setSubmitting(true)
    try {
      await updateProperty(editingProperty.id, values)
      setEditingProperty(null)
      await loadProperties()
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (property) => {
    const confirmed = window.confirm(`「${property.name}」を削除しますか？`)
    if (!confirmed) return

    try {
      await deleteProperty(property.id)
      if (editingProperty?.id === property.id) {
        setEditingProperty(null)
      }
      await loadProperties()
    } catch {
      setError('物件の削除に失敗しました。')
    }
  }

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

      <PropertyForm
        key={editingProperty?.id ?? 'new'}
        initialProperty={editingProperty}
        onSubmit={editingProperty ? handleUpdate : handleCreate}
        onCancel={() => setEditingProperty(null)}
        submitting={submitting}
      />

      {error && <p className="auth-form__error">{error}</p>}

      {loading ? (
        <p className="loading-text">読み込み中...</p>
      ) : properties.length === 0 ? (
        <p className="properties-empty">登録されている物件はまだありません。</p>
      ) : (
        <div className="property-list">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onEdit={setEditingProperty}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
