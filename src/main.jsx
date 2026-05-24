import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import store from './store.js'; 
import Paste from './pages/pastes.jsx'
import Home from './pages/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Viewpaste from './pages/viewpaste.jsx'
import { Toaster } from 'react-hot-toast';
const routes=createBrowserRouter(
  [
    {path:"/:id" ,
    element:
    <div>
    <Navbar/>
    <Home />
    </div>},
    {path:'/',
    element:
    <div>
      <Navbar/>
      <Home/>
    </div>
   },
   {
    path:'/paste',
    element:
    <div>
      <Navbar/>
      <Paste/>
    </div>
   },
   {
    path:'/paste/:id',
    element:
    <div>
      <Navbar/>
      <Viewpaste/>
    </div>
   }
  ]
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    
    <RouterProvider router={routes}>
    </RouterProvider>
    <Toaster position='top-right'/>
      </Provider>
  </StrictMode>,
)
