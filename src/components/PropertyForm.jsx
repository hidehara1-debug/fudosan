import { useState } from 'react'

const emptyValues = { name: '', rent: '', area: '', layout: '' }

// 物件の新規登録・編集で共用するフォーム
// initialProperty を渡すと編集モード、渡さない場合は新規登録モードになる
export function PropertyForm({ initialProperty, onSubmit, onCancel, submitting }) {
  const isEditing = Boolean(initialProperty)

  const [values, setValues] = useState(
    initialProperty
      ? {
          name: initialProperty.name,
          rent: String(initialProperty.rent),
          area: initialProperty.area,
          layout: initialProperty.layout,
        }
      : emptyValues
  )
  const [error, setError] = useState('')

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const rentNumber = Number(values.rent)
    if (!Number.isInteger(rentNumber) || rentNumber < 0) {
      setError('家賃は0以上の整数で入力してください。')
      return
    }

    try {
      await onSubmit({
        name: values.name,
        rent: rentNumber,
        area: values.area,
        layout: values.layout,
      })
      if (!isEditing) {
        setValues(emptyValues)
      }
    } catch {
      setError(isEditing ? '物件の更新に失敗しました。' : '物件の登録に失敗しました。')
    }
  }

  return (
    <form className="property-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? '物件を編集' : '物件を新規登録'}</h2>

      <div className="property-form__row">
        <label className="property-form__field">
          <span>物件名</span>
          <input type="text" value={values.name} onChange={handleChange('name')} required />
        </label>

        <label className="property-form__field">
          <span>家賃（円）</span>
          <input
            type="number"
            min="0"
            step="1"
            value={values.rent}
            onChange={handleChange('rent')}
            required
          />
        </label>

        <label className="property-form__field">
          <span>エリア</span>
          <input type="text" value={values.area} onChange={handleChange('area')} required />
        </label>

        <label className="property-form__field">
          <span>間取り</span>
          <input
            type="text"
            placeholder="例：1LDK"
            value={values.layout}
            onChange={handleChange('layout')}
            required
          />
        </label>
      </div>

      {error && <p className="auth-form__error">{error}</p>}

      <div className="property-form__actions">
        <button type="submit" disabled={submitting}>
          {isEditing ? '更新する' : '登録する'}
        </button>
        {isEditing && (
          <button type="button" className="secondary-button" onClick={onCancel}>
            キャンセル
          </button>
        )}
      </div>
    </form>
  )
}
