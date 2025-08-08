import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Container, Navbar, Nav, Table, Button, Form, Alert } from 'react-bootstrap';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AddEmployee from './pages/AddEmployee';
import UpdateEmployee from './pages/UpdateEmployee';

export default function App() {
    return (
        <Router>
            <Header />
            <Container className="main-content mt-4">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/add" element={<AddEmployee />} />
                    <Route path="/update/:id" element={<UpdateEmployee />} />
                </Routes>
            </Container>
        </Router>
    );
}
