import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FacebookLogin from '../loginpage/page';
import MainFrame from './page'; // Giả sử bạn có file Main.tsx
import ControlPage from '../page';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="../loginpage/page" element={<FacebookLogin />} />
        <Route path="/page" element={<ControlPage />} />
      </Routes>
    </Router>
  );
}
export default App;
