import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import MainPage from './pages/MainPage'
import NewTask from './pages/NewTask'
import AttTask from './pages/AttTask'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage/>} />
        <Route path="/NewTask" element={<NewTask/>} />
        <Route path="/AttTask" element={<AttTask/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
