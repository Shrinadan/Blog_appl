import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { postAPI } from '../../api';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';

// Comment components
import CommentForm from '../comments/CommentForm';
import CommentList from '../comments/CommentList';

const PostDetail = () => {
    const { postId } = useParams();
    const { user, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetchPost();
        // eslint-disable-next-line
    }, [postId]);

    const fetchPost = async () => {
        try {
            setLoading(true);
            const response = await postAPI.getById(postId);
            const data = response.data;
            setPost(data);
            setComments(data.comments || []);
        } catch (error) {
            console.error('Error fetching post:', error);
            toast.error('Post not found');
            navigate('/posts');
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePost = async () => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;
        try {
            await postAPI.delete(postId);
            toast.success('Post deleted successfully');
            navigate('/posts');
        } catch (error) {
            toast.error('Failed to delete post');
        }
    };

    // Comment handlers
    const handleCommentAdded = (newComment) => {
        setComments([...comments, newComment]);
    };

    const handleCommentDeleted = (commentId) => {
        setComments(comments.filter((c) => c.idInteger !== commentId));
    };

    if (loading) return <Loading />;
    if (!post) return <div className="text-center py-5">Post not found</div>;

    const isAuthor = user?.id === post.user?.id;
    const canEdit = isAuthor || isAdmin;
    const canDelete = isAuthor || isAdmin;

    const imageUrl = post.imageName
        ? postAPI.getImageUrl(post.imageName)
        : null;

    return (
        <Container>
            <Row>
                <Col lg={8} className="mx-auto">
                    <Card className="shadow">
                        {imageUrl && (
                            <Card.Img
                                variant="top"
                                src={imageUrl}
                                alt={post.title}
                                style={{ maxHeight: '400px', objectFit: 'cover' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        )}
                        <Card.Body className="p-4">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <Badge bg="secondary">
                                    {post.category?.categoryTitle || 'Uncategorized'}
                                </Badge>
                                <small className="text-muted">
                                    {new Date(post.addedDate).toLocaleString()}
                                </small>
                            </div>

                            <h2 className="mb-3">{post.title}</h2>

                            <div className="d-flex align-items-center mb-4">
                                <div className="avatar-placeholder me-2">
                                    {post.user?.name?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <div>
                                    <div className="fw-bold">{post.user?.name || 'Unknown'}</div>
                                    <small className="text-muted">{post.user?.email}</small>
                                </div>
                            </div>

                            <div className="post-content mb-4">
                                {post.content}
                            </div>

                            {canEdit && (
                                <div className="d-flex gap-2 mb-3">
                                    <Link to={`/posts/edit/${post.postId}`} className="btn btn-outline-primary btn-sm">
                                        Edit Post
                                    </Link>
                                    {canDelete && (
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={handleDeletePost}
                                        >
                                            Delete Post
                                        </Button>
                                    )}
                                </div>
                            )}
                        </Card.Body>
                    </Card>

                    {/* ============ COMMENTS SECTION ============ */}
                    <div className="mt-4">
                        <h5>Comments ({comments.length})</h5>
                        {isAuthenticated ? (
                            <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
                        ) : (
                            <p className="text-muted">
                                <Link to="/login">Login</Link> to leave a comment.
                            </p>
                        )}
                        <CommentList comments={comments} onDelete={handleCommentDeleted} />
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default PostDetail;