import React from 'react'
import { Navbar, Nav, Container } from 'react-bootstrap';


const Header = () => {
  return (
        <Navbar bg="dark" variant="dark" expand="lg" className='app-navbar'>
            <Container>
                <Navbar.Brand href="/">Employee CRUD App</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="/">Dashboard</Nav.Link>
                        <Nav.Link href="/add">Add Employee</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
  )
}

export default Header ;
