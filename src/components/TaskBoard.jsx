
import { useState } from 'react'

const columns = [
  { name: 'To do', color: 'text-blue-300', dot: 'bg-blue-400' },
  { name: 'In progress', color: 'text-cyan-300', dot: 'bg-cyan-400' },
  { name: 'Done', color: 'text-emerald-300', dot: 'bg-emerald-400' },
]

export default function TaskBoard() {
  const [tasks, setTasks] = useState([
    { name: 'Design API', col: 0 },
    { name: 'Build UI', col: 0 },
    { name: 'Set deadline', col: 0 },
  ])

  const move = (name) => {
    setTasks((all) =>
      all.map((task) =>
        task.name === name
          ? { ...task, col: (task.col + 1) % 3 }
          : task
      )
    )
  }

  return (
    <div className="my-5 w-full overflow-hidden rounded-2xl border border-blue-400/15 bg-[#030712]/80 p-3 shadow-xl shadow-blue-950/20 sm:p-4">

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-white sm:text-base">
            Project Task Board
          </h4>
          <p className="mt-1 text-xs text-slate-400">
            Interactive mini project management demo
          </p>
        </div>

        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold text-cyan-300">
          LIVE DEMO
        </span>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-slate-400">Completed tasks</span>
          <span className="font-semibold text-cyan-300">
            {tasks.filter((task) => task.col === 2).length}/{tasks.length}
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-500"
            style={{
              width: `${
                tasks.length
                  ? (tasks.filter((task) => task.col === 2).length /
                      tasks.length) *
                    100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      {/* Board */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {columns.map((column, index) => {
          const columnTasks = tasks.filter((task) => task.col === index)

          return (
            <div
              key={column.name}
              className="min-h-32 rounded-xl border border-white/5 bg-white/[0.03] p-3 transition-colors hover:border-blue-400/20"
            >
              {/* Column heading */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${column.dot}`} />
                  <h5 className={`text-xs font-bold ${column.color}`}>
                    {column.name}
                  </h5>
                </div>

                <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-400">
                  {columnTasks.length}
                </span>
              </div>

              {/* Tasks */}
              <div className="space-y-2">
                {columnTasks.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-white/10 px-2 py-4 text-center text-[10px] text-slate-500">
                    No tasks here
                  </p>
                ) : (
                  columnTasks.map((task) => (
                    <button
                      key={task.name}
                      type="button"
                      onClick={() => move(task.name)}
                      title="Click to move task to next stage"
                      className="group flex w-full items-center justify-between gap-2 rounded-lg border border-blue-400/10 bg-[#111c30] p-3 text-left text-xs text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-blue-950/60 hover:text-white"
                    >
                      <span className="font-medium">{task.name}</span>

                      <span className="shrink-0 text-cyan-400 opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                        →
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/5 pt-3">
        <span className="text-xs text-slate-500">
          Click any task to move it to the next stage
        </span>
        <span className="text-xs text-cyan-400">↗</span>
      </div>
    </div>
  )
}
