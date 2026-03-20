import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Home from './Home';
import FirstMeeting from './FirstMeeting';
import YourSmile from './YourSmile';
import OurDreams from './OurDreams';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/first-meeting" element={<FirstMeeting />} />
        <Route path="/your-smile" element={<YourSmile />} />
        <Route path="/our-dreams" element={<OurDreams />} />
      </Routes>
    </Router>
  );
}

export default App;
