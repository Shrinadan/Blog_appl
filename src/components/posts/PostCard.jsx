import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { postAPI } from '../../api';

const PostCard = ({ post }) => {
    const imageUrl = post.imageName
        ? postAPI.getImageUrl(post.imageName)
        : null;

    return (
        <Card className="h-100 shadow-sm card-hover">
            {imageUrl && (
                <Card.Img
                    variant="top"
                    src={imageUrl}
                    alt={post.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
            )}
            <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge bg="secondary" className="mb-2">
                        {post.category?.categoryTitle || 'Uncategorized'}
                    </Badge>
                    <small className="text-muted">
                        {new Date(post.addedDate).toLocaleDateString()}
                    </small>
                </div>
                <Card.Title as={Link} to={`/posts/${post.postId}`} className="text-decoration-none text-dark">
                    {post.title}
                </Card.Title>
                <Card.Text className="flex-grow-1 text-muted small">
                    {post.content && post.content.length > 120
                        ? `${post.content.substring(0, 120)}...`
                        : post.content}
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <small className="text-muted">
                        By {post.user?.name || 'Unknown'}
                    </small>
                    <Link to={`/posts/${post.postId}`} className="btn btn-sm btn-primary">
                        Read More
                    </Link>
                </div>
            </Card.Body>
        </Card>
    );
};

// ✅ Yeh line import karne ke liye zaroori hai
export default PostCard;