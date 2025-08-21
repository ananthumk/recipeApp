import Banner from './components/Banner'
import './App.css'
import Home from './components/Home'

function App() {

  return (
    <div className='w-full min-h-screen bg-neutral-50'>
      <div className="relative h-64 bg-orange-200 overflow-hidden">
        <Banner />
      </div>
      <Home />
    </div>
  )
}

export default App
