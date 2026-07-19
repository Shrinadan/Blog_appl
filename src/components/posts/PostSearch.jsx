import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { postAPI } from '../../api';
import PostCard from './PostCard';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';

const PostSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialKeyword = searchParams.get('q') || '';
  const [keyword, setKeyword] = useState(initialKeyword);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (initialKeyword) {
      performSearch(initialKeyword);
    }
    // eslint-disable-next-line
  }, [initialKeyword]);

  const performSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      toast.warning('Please enter a search term');
      return;
    }

    try {
      setLoading(true);
      setSearched(true);
      const response = await postAPI.search(searchTerm.trim());
      setResults(response.data || []);
      setSearchParams({ q: searchTerm.trim() });
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Search failed');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    performSearch(keyword);
  };

  return (
    <Container>
      <Row>
        <Col md={8} className="mx-auto">
          <h2 className="mb-4">Search Posts</h2>
          
          <Form onSubmit={handleSearch} className="mb-4">
            <div className="d-flex gap-2">
              <Form.Control
                type="text"
                placeholder="Search by title..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              <Button type="submit" variant="primary">
                Search
              </Button>
              <Link to="/posts" className="btn btn-outline-secondary">
                Clear
              </Link>
            </div>
          </Form>

          {loading ? (
            <Loading message="Searching..." />
          ) : searched ? (
            <>
              <p className="text-muted">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
              </p>
              {results.length === 0 ? (
                <div className="text-center py-5">
                  <h5>No posts found</h5>
                  <p className="text-muted">Try a different search term.</p>
                </div>
              ) : (
                <Row xs={1} md={2} className="g-4">
                  {results.map((post) => (
                    <Col key={post.postId}>
                      <PostCard post={post} />
                    </Col>
                  ))}
                </Row>
              )}
            </>
          ) : (
            <div className="text-center py-5 text-muted">
              <p>Enter a keyword to search for posts.</p>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default PostSearch;