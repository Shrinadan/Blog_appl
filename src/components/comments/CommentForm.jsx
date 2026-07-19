import React, { useState } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { commentAPI } from '../../api';
import { toast } from 'react-toastify';

const CommentForm = ({ postId, onCommentAdded }) => {
    const [content, setContent] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) {
            toast.warning('Please enter a comment');
            return;
        }

        setSubmitting(true);
        try {
            const response = await commentAPI.create(postId, { content: content.trim() });
            const newComment = response.data;
            onCommentAdded(newComment);
            setContent('');
            toast.success('Comment added');
        } catch (error) {
            console.error('Error adding comment:', error);
            toast.error('Failed to add comment');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Form onSubmit={handleSubmit} className="mb-3">
            <Form.Group>
                <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Write a comment..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={submitting}
                />
            </Form.Group>
            <Button
                type="submit"
                variant="primary"
                size="sm"
                className="mt-2"
                disabled={submitting}
            >
                {submitting ? (
                    <>
                        <Spinner as="span" animation="border" size="sm" className="me-2" />
                        Posting...
                    </>
                ) : (
                    'Post Comment'
                )}
            </Button>
        </Form>
    );
};

export default CommentForm;