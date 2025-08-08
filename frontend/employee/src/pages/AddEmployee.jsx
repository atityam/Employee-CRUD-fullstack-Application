

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Alert } from 'react-bootstrap';

const AddEmployee = () => {
    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
    };

    // The environment variable is only available in a Create React App build,
    // so it's not ideal for this self-contained code.
    // We will hardcode the URL for this example.
    const apiUrl = 'http://localhost:8080/api';
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // CORRECTED: Pass the 'employee' object in the POST request body.
            await axios.post(`${apiUrl}/employee`, employee); 
            navigate('/'); // Redirect to dashboard on success
        } catch (err) {
            setError('Failed to add employee. Please check the data and try again.');
            console.error('Error adding employee:', err);
        }
    };

    return (
        <div className="form-container">
            <h1 className="page-heading my-4">Add New Employee</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} className="custom-form">
                <Form.Group controlId="name" className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control 
                        type="text" 
                        name="name" 
                        value={employee.name} 
                        onChange={handleChange} 
                        required 
                    />
                </Form.Group>
                <Form.Group controlId="email" className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control 
                        type="email" 
                        name="email" 
                        value={employee.email} 
                        onChange={handleChange} 
                        required 
                    />
                </Form.Group>
                <Form.Group controlId="phone" className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control 
                        type="text" 
                        name="phone" 
                        value={employee.phone} 
                        onChange={handleChange} 
                    />
                </Form.Group>
                <Form.Group controlId="department" className="mb-3">
                    <Form.Label>Department</Form.Label>
                    <Form.Control 
                        type="text" 
                        name="department" 
                        value={employee.department} 
                        onChange={handleChange} 
                    />
                </Form.Group>
                <Button variant="primary" type="submit" className="form-submit-btn">
                    Add Employee
                </Button>
            </Form>
        </div>
    );
};

export default AddEmployee;