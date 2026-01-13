import { BrowserRouter, Routes, Route } from "react-router-dom";
import Loginpage from "./Components/Loginpage";
import Signuppage from "./Components/Signuppage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/signup" element={<Signuppage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
