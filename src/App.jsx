import { useEffect, useState,useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import './App.css'
import ViewData from './ViewData'
import Store from './Storage'
import Form from './Form'
import HeaderComponent from './HeaderComponent'
function App() {
 
  const [storeData,setStoreData]=useState([]);
  return (
    <>
    <Store.Provider value={{storeData,setStoreData}} >
       <BrowserRouter >
          <Routes>
            
            <Route path='/' element={<HeaderComponent />}  />
            <Route path='/addData' element={<Form />} />
            <Route path='/viewData' element={<ViewData />} />
            
          </Routes>

      </BrowserRouter>
    </Store.Provider>

    </>
  )
}

export default App;
