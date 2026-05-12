import Quiz from './components/Quiz';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="py-6 px-4 border-b border-gray-800">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <h1 className="text-2xl font-bold text-purple-500"> Quiz App</h1>
        </div>
      </header>

      <main className="flex items-center justify-center py-10 px-4">
        <Quiz />
      </main>
    </div>
  );
}

export default App;