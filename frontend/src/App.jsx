import { RouterProvider } from 'react-router/dom'
import { ProfileProvider } from './context/ProfileProvider.jsx'
import { router } from './routes/router.jsx'
import './styles/layouts.css'

export default function App() {
  return <ProfileProvider><RouterProvider router={router} /></ProfileProvider>
}
