const colors = { Red: '#ef4650', Purple: '#8b5cf6', Teal: '#0d9488', Orange: '#d97706' }

export default function ColorPicker() {
  const pick = (c) => document.documentElement.style.setProperty('--color-accent', c)

  return (
    <div className="flex gap-2">
      {Object.entries(colors).map(([name, c]) => (
        <button key={name} onClick={() => pick(c)} aria-label={`Use ${name}`} style={{ background: c }}
          className="size-6 rounded-full border-2 border-white/60 transition hover:scale-125 hover:rotate-12 active:scale-90" />
      ))}
    </div>
  )
}
