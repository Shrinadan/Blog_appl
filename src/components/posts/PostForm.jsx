import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { postAPI, categoryAPI } from '../../api';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';

const PostForm = () => {
    const { postId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const isEditing = !!postId;

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        categoryId: '',
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        fetchCategories();
        if (isEditing) {
            fetchPost();
        }
        // eslint-disable-next-line
    }, [postId]);

    const fetchCategories = async () => {
        try {
            const response = await categoryAPI.getAll();
            setCategories(response.data || []);
            if (!isEditing && response.data?.length > 0) {
                setFormData((prev) => ({ ...prev, categoryId: response.data[0].categoryId }));
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
            toast.error('Failed to load categories');
        }
    };

    const fetchPost = async () => {
        try {
            setLoading(true);
            const response = await postAPI.getById(postId);
            const data = response.data;
            setFormData({
                title: data.title || '',
                content: data.content || '',
                categoryId: data.category?.categoryId || '',
            });
            if (data.imageName) {
                setImagePreview(postAPI.getImageUrl(data.imageName));
            }
        } catch (error) {
            console.error('Error fetching post:', error);
            toast.error('Failed to load post');
            navigate('/posts');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (e) => setImagePreview(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.categoryId) {
            toast.error('Please select a category');
            return;
        }

        setSubmitting(true);
        try {
            let savedPost;
            if (isEditing) {
                const response = await postAPI.update(postId, {
                    title: formData.title,
                    content: formData.content,
                    category: { categoryId: formData.categoryId },
                });
                savedPost = response.data;
                toast.success('Post updated successfully');
            } else {
                const response = await postAPI.create(
                    user.id,
                    formData.categoryId,
                    {
                        title: formData.title,
                        content: formData.content,
                    }
                );
                savedPost = response.data;
                toast.success('Post created successfully');
            }

            // Upload image if selected
            if (imageFile && savedPost.postId) {
                const formDataImage = new FormData();
                formDataImage.append('image', imageFile);
                await postAPI.uploadImage(savedPost.postId, formDataImage);
                toast.success('Image uploaded successfully');
            }

            navigate(`/posts/${savedPost.postId}`);
        } catch (error) {
            console.error('Error saving post:', error);
            toast.error(error.response?.data?.message || 'Failed to save post');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Loading />;

    return (
        <Container>
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="shadow">
                        <Card.Body className="p-4">
                            <h3>{isEditing ? 'Edit Post' : 'Create New Post'}</h3>
                            <hr />
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="title"
                                        placeholder="Enter post title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.categoryId} value={cat.categoryId}>
                                                {cat.categoryTitle}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Content</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={8}
                                        name="content"
                                        placeholder="Write your post content here..."
                                        value={formData.content}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Post Image</Form.Label>
                                    <Form.Control
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                    {imagePreview && (
                                        <div className="mt-2">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{ maxHeight: '200px', maxWidth: '100%', objectFit: 'contain' }}
                                            />
                                        </div>
                                    )}
                                </Form.Group>

                                <div className="d-flex gap-2">
                                    <Button
                                        variant="primary"
                                        type="submit"
                                        disabled={submitting}
                                    >
                                        {submitting
                                            ? isEditing ? 'Updating...' : 'Creating...'
                                            : isEditing ? 'Update Post' : 'Create Post'
                                        }
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        type="button"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default PostForm;