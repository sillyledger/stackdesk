import { PARENT_NAME, PARENT_URL } from '../lib/site'

/** The parent company name, linked to its site. */
export default function Point7() {
  return (
    <a href={PARENT_URL} className="inline" target="_blank" rel="noopener noreferrer">
      {PARENT_NAME}
    </a>
  )
}
