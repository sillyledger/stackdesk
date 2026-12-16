export default function ToolIcon({
  name,
  large = false,
}: {
  name: string
  large?: boolean
}) {
  return (
    <span className={`tool-icon${large ? ' tool-icon-lg' : ''}`} aria-hidden="true">
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
