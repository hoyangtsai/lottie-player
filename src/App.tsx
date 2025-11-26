function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Lottie Editor
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your Vite + React + TypeScript + Tailwind CSS setup is complete!
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-green-800 font-medium">React is working</span>
          </div>

          <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-800 font-medium">TypeScript is configured</span>
          </div>

          <div className="flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-purple-800 font-medium">Tailwind CSS is styled</span>
          </div>
        </div>

        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Next Steps</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Start building your Lottie animation editor</li>
            <li>Add lottie-web library for animation playback</li>
            <li>Create components for file upload and editing</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
