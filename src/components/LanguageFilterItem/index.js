// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {filterDetails, isActive, updateLanguage} = props
  const {id, language} = filterDetails

  const onClickLanguage = () => {
    updateLanguage(id)
  }

  const activeClass = isActive ? 'active-btn' : ''

  return (
    <li className="language-item">
      <button
        type="button"
        className={`language-button ${activeClass}`}
        onClick={onClickLanguage}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
