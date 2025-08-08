
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Form, Button, Alert } from 'react-bootstrap';


const UpdateEmployee = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
    });
    const [error, setError] = useState('');
    const apiUrl =  'http://localhost:8080/api';
    // Fetches the employee data based on the ID from the URL
    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await axios.get(`${apiUrl}/employee/${id}`);
                setEmployee(response.data);
                setError('');
            } catch (err) {
                setError('Failed to fetch employee details. Please ensure the backend is running and the ID is valid.');
                console.error('Error fetching employee:', err);
            }
        };
        fetchEmployee();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.patch(`${apiUrl}/employee/${id}`, employee);
            navigate('/'); // Redirect to dashboard on success
        } catch (err) {
            setError('Failed to update employee. Please try again.');
            console.error('Error updating employee:', err);
        }
    };

    return (
        <div className='form-container'>
            <h1 className="page-heading my-4">Update Employee</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} className='custom-form'>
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
                <Button variant="primary" type="submit" className='form-submit-btn'>
                    Update Employee
                </Button>
            </Form>
        </div>
    );
};
export default UpdateEmployee;