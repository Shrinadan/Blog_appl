import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Pagination, Button, InputGroup } from 'react-bootstrap';
import { postAPI, categoryAPI } from '../../api';   // ✅ yahi sahi hai
import PostCard from './PostCard';
import Loading from '../common/Loading';
import { toast } from 'react-toastify';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(
    parseInt(localStorage.getItem('blog_pageSize') || '6')
  );
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [sortBy, setSortBy] = useState('addedDate');
  const [sortDir, setSortDir] = useState('desc');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [goToPage, setGoToPage] = useState('');
  const [allCategoryPosts, setAllCategoryPosts] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line
  }, [pageNumber, pageSize, sortBy, sortDir, selectedCategory]);

  useEffect(() => {
    localStorage.setItem('blog_pageSize', pageSize.toString());
  }, [pageSize]);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);
      if (selectedCategory) {
        // Category filter: fetch all posts, client-side pagination
        const response = await postAPI.getByCategory(selectedCategory);
        const allPosts = response.data || [];
        setAllCategoryPosts(allPosts);
        setTotalElements(allPosts.length);
        const total = Math.ceil(allPosts.length / pageSize) || 1;
        setTotalPages(total);
        const start = pageNumber * pageSize;
        const end = start + pageSize;
        setPosts(allPosts.slice(start, end));
      } else {
        // All categories: backend pagination
        const response = await postAPI.getAll(pageNumber, pageSize, sortBy, sortDir);
        const data = response.data;
        setPosts(data.content || []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
        setAllCategoryPosts([]);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  // Re-slice when page changes for category
  useEffect(() => {
    if (selectedCategory && allCategoryPosts.length > 0) {
      const start = pageNumber * pageSize;
      const end = start + pageSize;
      setPosts(allCategoryPosts.slice(start, end));
    }
    // eslint-disable-next-line
  }, [pageNumber, pageSize, selectedCategory, allCategoryPosts]);

  const handlePageChange = (page) => {
    if (page >= 0 && page < totalPages) {
      setPageNumber(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setPageNumber(0);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    const [sortBy, sortDir] = value.split(':');
    setSortBy(sortBy);
    setSortDir(sortDir);
    setPageNumber(0);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setPageNumber(0);
  };

  const handleGoToPage = (e) => {
    e.preventDefault();
    const page = parseInt(goToPage);
    if (page >= 1 && page <= totalPages) {
      handlePageChange(page - 1);
      setGoToPage('');
    } else {
      toast.warning(`Please enter a page between 1 and ${totalPages}`);
    }
  };

  const getPaginationItems = () => {
    const items = [];
    const maxVisible = 5;
    const current = pageNumber + 1;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
    } else {
      items.push(1);
      if (current > 3) items.push('...');
      const start = Math.max(2, current - 1);
      const end = Math.min(totalPages - 1, current + 1);
      for (let i = start; i <= end; i++) {
        items.push(i);
      }
      if (current < totalPages - 2) items.push('...');
      items.push(totalPages);
    }
    return items;
  };

  if (loading && pageNumber === 0) return <Loading />;

  const startItem = totalElements > 0 ? pageNumber * pageSize + 1 : 0;
  const endItem = Math.min((pageNumber + 1) * pageSize, totalElements);

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h2>All Posts</h2>
        <div className="d-flex gap-2 flex-wrap">
          {/* Category Filter */}
          <Form.Select
            size="sm"
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{ width: '180px' }}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.categoryId} value={cat.categoryId}>
                {cat.categoryTitle}
              </option>
            ))}
          </Form.Select>

          <Form.Select
            size="sm"
            value={`${sortBy}:${sortDir}`}
            onChange={handleSortChange}
            style={{ width: '150px' }}
          >
            <option value="addedDate:desc">Newest</option>
            <option value="addedDate:asc">Oldest</option>
            <option value="title:asc">Title A-Z</option>
            <option value="title:desc">Title Z-A</option>
          </Form.Select>

          <Form.Select
            size="sm"
            value={pageSize}
            onChange={handlePageSizeChange}
            style={{ width: '120px' }}
          >
            <option value={6}>6 per page</option>
            <option value={12}>12 per page</option>
            <option value={24}>24 per page</option>
            <option value={48}>48 per page</option>
          </Form.Select>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-5">
          <h4>No posts available</h4>
          <p className="text-muted">
            {selectedCategory ? 'No posts in this category.' : 'Be the first to create a post!'}
          </p>
        </div>
      ) : (
        <>
          <Row xs={1} md={2} lg={3} className="g-4">
            {posts.map((post) => (
              <Col key={post.postId}>
                <PostCard post={post} />
              </Col>
            ))}
          </Row>

          {totalPages > 1 && (
            <div className="mt-4">
              <div className="d-flex justify-content-between align-items-center flex-wrap">
                <span className="text-muted small">
                  Showing {startItem}-{endItem} of {totalElements} posts
                </span>

                <div className="d-flex align-items-center gap-3">
                  <Form onSubmit={handleGoToPage} className="d-flex gap-1">
                    <InputGroup size="sm">
                      <Form.Control
                        type="number"
                        placeholder="Page"
                        value={goToPage}
                        onChange={(e) => setGoToPage(e.target.value)}
                        style={{ width: '70px' }}
                        min={1}
                        max={totalPages}
                      />
                      <Button type="submit" variant="outline-primary" size="sm">
                        Go
                      </Button>
                    </InputGroup>
                  </Form>

                  <Pagination size="sm" className="mb-0">
                    <Pagination.First
                      onClick={() => handlePageChange(0)}
                      disabled={pageNumber === 0}
                    />
                    <Pagination.Prev
                      onClick={() => handlePageChange(pageNumber - 1)}
                      disabled={pageNumber === 0}
                    />

                    {getPaginationItems().map((item, index) =>
                      item === '...' ? (
                        <Pagination.Ellipsis key={`ellipsis-${index}`} />
                      ) : (
                        <Pagination.Item
                          key={item}
                          active={item === pageNumber + 1}
                          onClick={() => handlePageChange(item - 1)}
                        >
                          {item}
                        </Pagination.Item>
                      )
                    )}

                    <Pagination.Next
                      onClick={() => handlePageChange(pageNumber + 1)}
                      disabled={pageNumber === totalPages - 1}
                    />
                    <Pagination.Last
                      onClick={() => handlePageChange(totalPages - 1)}
                      disabled={pageNumber === totalPages - 1}
                    />
                  </Pagination>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </Container>
  );
};

export default PostList;