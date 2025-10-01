import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Service } from './Pages/Service'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import Temple from './Pages/Temple'
import Membership from './Pages/Membership'
import Gallery from './Pages/Gallery'
import Magazine from './Pages/Magazine'
import Review from './Pages/Review'
import Sidebar from './Components/Sidebar/Sidebar'
import { Home } from './Pages/Home'
import { Footer } from './Components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HashRouter>
    <Sidebar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/service' element={[<Service/>,<Footer/>]} />
      <Route path='/temple' element={[<Temple/>,<Footer/>]} />
      <Route path='/membership' element={[<Membership/>,<Footer/>]} />
      <Route path='/gallery' element={[<Gallery/>,<Footer/>]}/>
      <Route path='/magazine' element={[<Magazine/>,<Footer/>]}/>
      <Route path='/review' element={[<Review/>,<Footer/>]}/>
    </Routes>

    </HashRouter>
    </>
  )
}

export default App
