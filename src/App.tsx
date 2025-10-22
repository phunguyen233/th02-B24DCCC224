import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
import "./App.css"

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-container" style={{ padding: 20 }}>
        <h1>Bài Thực Hành 02 - React + TypeScript</h1>
        <nav style={{ marginBottom: 20 }}>
          <Link to="/weather" style={{ marginRight: 10 }}>Bài 1 - Thời tiết</Link>
          <Link to="/students" style={{ marginRight: 10 }}>Bài 2 - Sinh viên</Link>
          <Link to="/news">Bài 3 - Tin tức</Link>
        </nav>

        <Routes>
          <Route path="/weather" element={<WeatherApp />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/news" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
