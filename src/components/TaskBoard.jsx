import { useState } from 'react'

const columns = ['To do', 'In progress', 'Done']

export default function TaskBoard() {
  const [tasks, setTasks] = useState([
    { name: 'Design API', col: 0 }, { name: 'Build UI', col: 0 }, { name: 'Set deadline', col: 0 },
  ])
  const move = (name) =>
    setTasks((all) => all.map((t) => (t.name === name ? { ...t, col: (t.col + 1) % 3 } : t)))

  return (
    <div className="mb-4 w-full">
      <p className="mb-2 text-xs text-zinc-500">Mini demo: tap a task to move it.</p>
      <div className="grid grid-cols-3 gap-2">
        {columns.map((c, i) => (
          <div key={c} className="min-h-36 rounded-xl bg-white/5 p-2 text-xs">
            <b>{c}</b>
            {tasks.filter((t) => t.col === i).map((t) => (
              <button key={t.name} onClick={() => move(t.name)} className="mt-2 block w-full animate-rise rounded-md bg-white p-2 text-black">{t.name}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
