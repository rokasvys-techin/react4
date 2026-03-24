import { useState } from 'react';
import './App.css'
import Header from './components/Header/Header';
import CharacterList from './components/CharacterList/CharacterList'
import Home from './components/Home/Home.jsx';
import About from './components/About/About.jsx';
import Missing from './components/Missing/Missing.jsx';
import { Link, Route, Routes } from 'react-router-dom';
import React2 from './components/React2/React2.jsx';
import React1 from './components/React1/React1.jsx';

function App() {

    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/react2" element={<React2/>}/>
                <Route path="/react1" element={<React1/>}/>
                <Route path="*" element={<Missing/>}/>
            </Routes>
        </div>
    )
}

export default App
