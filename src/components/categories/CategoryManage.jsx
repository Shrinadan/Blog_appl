import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Modal, Badge } from 'react-bootstrap';
import { categoryAPI } from '../../api';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';

const CategoryManage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        categoryTitle: '',
        categoryDescription: '',
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await categoryAPI.getAll();
            setCategories(response.data || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
            toast.error('Failed to load categories');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (category = null) => {
        if (category) {
            setEditing(category.categoryId);
            setFormData({
                categoryTitle: category.categoryTitle || '',
                categoryDescription: category.categoryDescription || '',
            });
        } else {
            setEditing(null);
            setFormData({
                categoryTitle: '',
                categoryDescription: '',
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditing(null);
        setFormData({ categoryTitle: '', categoryDescription: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            if (editing) {
                await categoryAPI.update(editing, formData);
                toast.success('Category updated successfully');
            } else {
                await categoryAPI.create(formData);
                toast.success('Category created successfully');
            }
            handleCloseModal();
            await fetchCategories();
        } catch (error) {
            console.error('Error saving category:', error);
            toast.error(error.response?.data?.message || 'Failed to save category');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) return;
        try {
            await categoryAPI.delete(id);
            toast.success('Category deleted');
            await fetchCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            toast.error('Failed to delete category');
        }
    };

    if (loading) return <Loading />;

    return (
        <Container>
            <Row>
                <Col md={10} className="mx-auto">
                    <Card className="shadow">
                        <Card.Body>
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h3>Manage Categories</h3>
                                <Button variant="primary" onClick={() => handleOpenModal()}>
                                    + Add Category
                                </Button>
                            </div>

                            {categories.length === 0 ? (
                                <div className="text-center py-4 text-muted">
                                    No categories found. Create your first category!
                                </div>
                            ) : (
                                <Table striped hover responsive>
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Title</th>
                                            <th>Description</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {categories.map((cat, index) => (
                                            <tr key={cat.categoryId}>
                                                <td>{index + 1}</td>
                                                <td>
                                                    <Badge bg="secondary">{cat.categoryTitle}</Badge>
                                                </td>
                                                <td>{cat.categoryDescription}</td>
                                                <td>
                                                    <Button
                                                        variant="outline-primary"
                                                        size="sm"
                                                        className="me-1"
                                                        onClick={() => handleOpenModal(cat)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        onClick={() => handleDelete(cat.categoryId)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Modal */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{editing ? 'Edit Category' : 'Add Category'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Category Title</Form.Label>
                            <Form.Control
                                type="text"
                                name="categoryTitle"
                                placeholder="Enter category title"
                                value={formData.categoryTitle}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Category Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="categoryDescription"
                                placeholder="Enter category description"
                                value={formData.categoryDescription}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={submitting}>
                            {submitting ? 'Saving...' : 'Save'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
};

// ✅ Yeh line important hai – export default
export default CategoryManage;