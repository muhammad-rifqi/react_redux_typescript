import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import Login from "./app/pages/Login";
import Home from "./app/pages/Home";
import About from "./app/pages/About";

function App() {
  const auth = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      <Route
        path="/"
        element={
          auth.isLoggedIn ? <Home /> : <Navigate to="/login" />
        }
      />
       <Route
        path="/about"
        element={
          auth.isLoggedIn ? <About /> : <Navigate to="/login" />
        }
      />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;