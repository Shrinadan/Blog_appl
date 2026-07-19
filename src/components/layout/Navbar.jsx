import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Dropdown, Badge, Form, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getUserRole = () => {
    if (!user?.roles || user.roles.length === 0) return 'USER';
    const role = user.roles.find(r => r.name === 'ADMIN');
    return role ? 'ADMIN' : 'USER';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchKeyword.trim()) {
      navigate(`/posts/search?q=${encodeURIComponent(searchKeyword.trim())}`);
      setSearchKeyword('');
    }
  };

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          📝 BlogApp
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="navbar-nav" />
        <BsNavbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/posts">Posts</Nav.Link>
          </Nav>

          {/* Search Bar */}
          <Form onSubmit={handleSearch} className="d-flex mx-3">
            <Form.Control
              type="search"
              placeholder="Search posts..."
              className="me-2"
              size="sm"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              style={{ width: '200px' }}
            />
            <Button variant="outline-light" size="sm" type="submit">
              🔍
            </Button>
          </Form>

          <Nav>
            {isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/categories">Categories</Nav.Link>
                <Nav.Link as={Link} to="/posts/create">+ New Post</Nav.Link>

                {isAdmin && (
                  <Nav.Link as={Link} to="/users">👥 Users</Nav.Link>
                )}

                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="user-dropdown">
                    {user?.name || 'User'}
                    {' '}
                    <Badge bg={isAdmin ? 'danger' : 'secondary'} pill>
                      {getUserRole()}
                    </Badge>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item as={Link} to="/profile">
                      👤 Profile
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item className="text-muted small">
                      Role: <strong>{getUserRole()}</strong>
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout}>
                      🚪 Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;