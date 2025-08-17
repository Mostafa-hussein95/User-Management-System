import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home/Home'
import Login from './Pages/Login/Login'
import Profile from './Pages/Profile/Profile'
import Users from './Pages/Users/Users'
import AddUser from './Pages/AddUser/AddUser'
import AuthLayout from './Layouts/AuthLayout'
import MasterLayout from './Layouts/MasterLayout'
import { ToastContainer } from 'react-toastify'
import UpdateUser from './Pages/UpdateUser/UpdateUser'

function App() {

  const routes = createBrowserRouter(
    [{
      path: '/', element: <AuthLayout />, children: [
        { index: true, element: <Login /> },
        { path: 'login', element: <Login /> },]
    },

    {
      path: 'dashboard', element: <MasterLayout />, children: [
        { index: true, element: <Home /> },
        { path: 'home', element: <Home /> },
        { path: 'profile', element: <Profile /> },
        { path: 'users', element: <Users /> },
        { path: 'adduser', element: <AddUser /> },
        { path: 'updateuser/:id', element: <UpdateUser/> },

      ]
    }]
  )
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <RouterProvider router={routes} ></RouterProvider>
    </>
  )
}

export default App
