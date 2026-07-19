import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <Container>
            <Row className="justify-content-center">
                <Col md={8} className="text-center">
                    <h1 className="display-3 fw-bold text-primary">Welcome to BlogApp</h1>
                    <p className="lead text-muted">
                        Share your thoughts, stories, and ideas with the world.
                    </p>
                    <hr />
                    <div className="mt-4">
                        <Link to="/posts" className="btn btn-primary btn-lg me-2">
                            Browse Posts
                        </Link>
                        <Link to="/register" className="btn btn-outline-secondary btn-lg">
                            Get Started
                        </Link>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default Home;