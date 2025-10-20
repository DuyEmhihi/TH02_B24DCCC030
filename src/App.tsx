import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "./navbar/navbar";
import StudentDetail from "./sinhvien/detail";
import StudentList from "./sinhvien/list";
import News from "./tintuc/news";
import Weather from "./thoitiet/weather";
// @ts-ignore: side-effect import of CSS without type declarations
import "./App.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/bai1" element={<Weather />} />
          <Route path="/bai2" element={<StudentList />} />
          <Route path="/bai2/:id" element={<StudentDetail />} />
          <Route path="/bai3" element={<News />} />
        </Routes>
      </div>
    </Router>
  );
}