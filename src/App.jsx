import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css'

import Todo from "./components/Todo.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";

function App() {

  return (
    <Router>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/todo" element={<Todo />} />

      </Routes>

    </Router>
  )
}

export default App