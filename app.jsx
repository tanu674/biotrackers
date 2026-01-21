
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import WasteLog from "./pages/WasteLog";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";

function Test() {
  return <h1>Test Page</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/test" element={<Test />}
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/waste-log" element={<WasteLog />} />
      </Routes> 
    </BrowserRouter>
  );
}

export default App;
