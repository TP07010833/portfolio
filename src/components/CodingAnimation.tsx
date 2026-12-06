import { useEffect, useState } from 'react'

const lines = [
  [{ text: 'def', color: 'purple' }, { text: ' ' }, { text: 'solve_problem', color: 'green' }, { text: '(problem):' }],
  [{ text: '  requirements = ' }, { text: 'analyze', color: 'blue' }, { text: '(problem)' }],
  [{ text: '  solution = ' }, { text: 'build', color: 'blue' }, { text: '(requirements)' }],
  [{ text: '  ' }, { text: 'return', color: 'purple' }, { text: ' ' }, { text: 'validate', color: 'yellow' }, { text: '(solution)' }],
  [],
]

let offset = 0
const code = lines.map(tokens => {
  const start = offset
  const parts = tokens.map(token => {
    const part = { ...token, start: offset }
    offset += token.text.length
    return part
  })
  const end = offset
  offset += 1
  return { start, end, parts }
})
const lastCharacter = code[code.length - 1].start

export default function CodingAnimation() {
  const [position, setPosition] = useState<number | null>(null)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined

    const updateMotion = () => {
      window.clearInterval(timer)
      if (preference.matches) {
        setPosition(null)
        return
      }
      setPosition(0)
      timer = window.setInterval(() => {
        if (!document.hidden) setPosition(previous => ((previous ?? 0) + 1) % (lastCharacter + 10))
      }, 52)
    }

    updateMotion()
    preference.addEventListener('change', updateMotion)
    return () => {
      window.clearInterval(timer)
      preference.removeEventListener('change', updateMotion)
    }
  }, [])

  const visibleCharacters = Math.min(position ?? lastCharacter, lastCharacter)

  return (
    <div className="code-lines">
      {code.map(({ start, end, parts }, index) => (
        <div className="typing-line" key={start}>
          <span className="line-no">{String(index + 1).padStart(2, '0')}</span>
          {parts.map(({ start: partStart, text, color }) => (
            <span key={partStart} className={color ? 'code-' + color : undefined}>
              {text.slice(0, Math.max(0, visibleCharacters - partStart))}
            </span>
          ))}
          {position !== null && visibleCharacters >= start && visibleCharacters <= end && <i className="typing-caret" />}
        </div>
      ))}
    </div>
  )
}
