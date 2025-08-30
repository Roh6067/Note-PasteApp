import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'
import { Toaster } from 'react-hot-toast'

// Layout component to wrap all routes
const Layout = ({ children }) => {
  return (
    <div>
      <Navbar />
      {children}
      <Toaster 
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#F0F8FF',
            color: '#000',
          },
        }}
      />
    </div>
  )
}

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: 
      <Layout>
        <Home />
      </Layout>
    },
    {
      path: "/pastes",
      element: 
      <Layout>
        <Paste />
      </Layout>
    },
    {
      path: "/pastes/:id",
      element: 
      <Layout>
        <ViewPaste />
      </Layout>
    },
  ]
)

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App