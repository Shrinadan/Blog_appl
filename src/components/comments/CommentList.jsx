import React from 'react';
import { ListGroup, Button, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { commentAPI } from '../../api';
import { toast } from 'react-toastify';

const CommentList = ({ comments, onDelete }) => {
    const { user, isAdmin } = useAuth();

    const handleDelete = async (commentId) => {
        if (!window.confirm('Are you sure you want to delete this comment?')) return;
        try {
            await commentAPI.delete(commentId);
            onDelete(commentId);
            toast.success('Comment deleted');
        } catch (error) {
            toast.error('Failed to delete comment');
        }
    };

    if (!comments || comments.length === 0) {
        return (
            <div className="text-muted text-center py-3">
                No comments yet. Be the first to comment!
            </div>
        );
    }

    return (
        <ListGroup variant="flush">
            {comments.map((comment) => {
                const isAuthor = user?.id === comment.user?.id;
                const canDelete = isAuthor || isAdmin;

                return (
                    <ListGroup.Item key={comment.idInteger} className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                            <div className="d-flex align-items-center gap-2 mb-1">
                                <div className="avatar-placeholder" style={{ width: '30px', height: '30px', fontSize: '14px' }}>
                                    {comment.user?.name?.[0]?.toUpperCase() || 'U'}
                                </div>
                                <span className="fw-bold small">
                                    {comment.user?.name || 'Unknown'}
                                </span>
                                <Badge bg="light" text="dark" className="small">
                                    {comment.user?.email || ''}
                                </Badge>
                            </div>
                            <p className="mb-1">{comment.content}</p>
                        </div>
                        {canDelete && (
                            <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDelete(comment.idInteger)}
                            >
                                Delete
                            </Button>
                        )}
                    </ListGroup.Item>
                );
            })}
        </ListGroup>
    );
};

export default CommentList;