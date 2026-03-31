import React, { useState } from 'react'
import AgentRunPanel from './components/AgentRunPanel'

function App() {
  const [activeFixture, setActiveFixture] = useState('none')

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 italic">Jcurve<span className="text-sky-400">IQ</span></h1>
          <p className="text-slate-400 text-sm">Frontend Engineer Assessment</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveFixture('success')}
            className={`px-4 py-2 rounded transition-colors ${activeFixture === 'success' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            Run Success Fixture
          </button>
          <button 
            onClick={() => setActiveFixture('error')}
            className={`px-4 py-2 rounded transition-colors ${activeFixture === 'error' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            Run Error Fixture
          </button>
          <button 
            onClick={() => setActiveFixture('none')}
            className="px-4 py-2 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 transition-colors"
          >
            Reset
          </button>
        </div>
      </header>

      <main>
        <AgentRunPanel fixtureType={activeFixture} />
      </main>
    </div>
  )
}

export default App
