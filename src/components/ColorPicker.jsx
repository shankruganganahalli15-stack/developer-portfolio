import React, { useEffect } from 'react'

const colors = {
  Blue: '#3b82f6',
  Violet: '#8b5cf6',
  Red: '#ef4650',
  Green: '#22c55e',
  Yellow: '#eab308',
}

const ColorPicker = () => {
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--color-accent',
      colors.Blue
    )
  }, [])

  const pick = (color) => {
    document.documentElement.style.setProperty('--color-accent', color)
  }

  return (
    <div className="flex items-center gap-2">
      {Object.entries(colors).map(([name, color]) => (
        <button
          key={name}
          type="button"
          onClick={() => pick(color)}
          aria-label={`Use ${name}`}
          title={name}
          style={{ backgroundColor: color }}
          className="size-6 rounded-full border-2 border-white/60 transition-all duration-300 hover:scale-125 hover:rotate-12 active:scale-90"
        />
      ))}
    </div>
  )
}

export default ColorPicker