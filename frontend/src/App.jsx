import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import EditStudent from "./pages/EditStudent";

const App = () => (
  <div className="container">
    <header className="topbar">
      <Link to="/" className="brand">Student Manager</Link>
      <nav>
        <Link to="/" className="nav-link">Home</Link>
      </nav>
    </header>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/edit/:id" element={<EditStudent />} />
    </Routes>
  </div>
);

export default App;

