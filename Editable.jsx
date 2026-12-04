// Renders copy; text still wrapped in [brackets] is shown as an obvious placeholder.
export default function Editable({ text }) {
  const placeholder = text.trim().startsWith('[')
  return <p className={placeholder ? 'placeholder' : ''}>{text}</p>
}
