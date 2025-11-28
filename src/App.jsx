import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Authorization from './pages/Authorization/Authorization.jsx'
import Main from './pages/Main/Main.jsx'
import Clients from "./pages/Clients/Clients.jsx";
import Transactions from "./pages/Transactions/Transactions.jsx";
import Users from "./pages/Users/Users.jsx";
import ClientInfo from "./pages/ClientInfo/ClientInfo.jsx"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<Authorization/>} />
        <Route path="/main" element={<Main/>} />
        <Route path="clients" element={<Clients />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="users" element={<Users />} />
        <Route path="*" element={<Authorization />} />
        <Route path="/clients/:id" element={<ClientInfo/>} />
      </Routes>
    </Router>
  );
}

export default App
