import LoginPage from './features/auth/LoginPage';
import {Route, Routes} from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />}/>
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <div>Dashboard</div>
        </ProtectedRoute>
      }/>
    </Routes>
  )
}

export default App
