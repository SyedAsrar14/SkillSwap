import { RouterProvider } from 'react-router/dom'
import { router } from './routes/router.jsx'
import './styles/layouts.css'

export default function App() {
  return <RouterProvider router={router} />
}
