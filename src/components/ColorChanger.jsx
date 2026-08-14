import { useState } from "react"

const ColorChanger = () => {
  const [color, setColor] = useState("#e0e7ff")

  const changeColor = (newColor) => {
    setColor(newColor)
  }

  const colors = [
    {
      name: "Lavender",
      value: "#e0e7ff",
    },
    {
      name: "Sky",
      value: "#e0f2fe",
    },
    {
      name: "Mint",
      value: "#d1fae5",
    },
    {
      name: "Rose",
      value: "#ffe4e6",
    },
    {
      name: "Peach",
      value: "#ffedd5",
    },
  ]

  return (
    <div
      className="flex min-h-screen items-center justify-center p-6 transition-colors duration-500"
      style={{ backgroundColor: color }}
    >
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Practical 04
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Background Color Changer
          </h1>

          <p className="mt-3 text-slate-500">
            Select a color to change the background
          </p>
        </div>

        {/* Color Preview */}
        <div
          className="mx-auto mb-8 h-32 w-full rounded-2xl border-4 border-white shadow-inner"
          style={{ backgroundColor: color }}
        />

        {/* Current Color */}
        <div className="mb-7 rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">
            Current Color
          </p>

          <p className="mt-1 font-mono font-bold uppercase text-slate-700">
            {color}
          </p>
        </div>

        {/* Color Buttons */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {colors.map((item) => (
            <button
              key={item.value}
              onClick={() => changeColor(item.value)}
              className="rounded-xl px-4 py-3 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              style={{ backgroundColor: item.value }}
            >
              {item.name}
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}

export default ColorChanger