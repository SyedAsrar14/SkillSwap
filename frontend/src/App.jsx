import { Route, Routes } from 'react-router'

function InitializationScreen() {
  return (
    <main className="min-vh-100 d-flex flex-column justify-content-center align-items-center text-center bg-body-tertiary p-4">
      <h1 className="display-3 fw-bold text-primary">SkillSwap</h1>
      <p className="lead text-body-secondary">Learn. Teach. Connect. Grow.</p>
      <p className="alert alert-success mt-3 mb-0">Frontend initialized successfully</p>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitializationScreen />} />
    </Routes>
  )
}
