import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Table, Button, Alert } from 'react-bootstrap';

const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const apiUrl = 'http://localhost:8080/api';

    const fetchEmployees = async () => {
        try {
            const response = await axios.get(`${apiUrl}/employees`);
            setEmployees(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch employees. Please ensure the backend is running and accessible.');
            console.error('Error fetching employees:', err);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // Handles the deletion of an employee
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${apiUrl}/employee/${id}`);
            // After successful deletion, refresh the employee list
            fetchEmployees();
            setError('');
        } catch (err) {
            setError('Failed to delete employee. Please try again.');
            console.error('Error deleting employee:', err);
        }
    };

    return (
        <div className="dashboard">
            <h1 className="page-heading my-4">Employee Dashboard</h1>
            {error && <Alert variant="danger">{error}</Alert>}
            <Table striped bordered hover responsive className="employee-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.department}</td>
                            <td>
                                <Button 
                                    variant="warning" 
                                    className="me-2"
                                    onClick={() => navigate(`/update/${employee.id}`)}
                                >
                                    Update
                                </Button>
                                <Button 
                                    variant="danger" 
                                    onClick={() => handleDelete(employee.id)}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};
export default Dashboard;
