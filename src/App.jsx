import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import { HomeLayOut, Landing, Project_Skill } from './pages'


const router = createBrowserRouter([
  {
    element: <HomeLayOut />,
    errorElement: <h1>something went wrong...</h1>,
    path: "/",
    children: [
      {
        index: true,
        element: <Landing />
      },
      {
        path: "projects",
        element: <Project_Skill />
      }
    ]
  }
])

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App