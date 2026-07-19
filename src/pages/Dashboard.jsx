import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postAPI, categoryAPI, userAPI } from '../api';
import Loading from '../components/common/Loading';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalCategories: 0,
    totalUsers: 0,
  });
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch all data in parallel
      const [postsRes, categoriesRes, usersRes] = await Promise.all([
        postAPI.getAll(0, 100), // Get all posts (max 100)
        categoryAPI.getAll(),
        userAPI.getAll(),
      ]);

      setStats({
        totalPosts: postsRes.data?.totalElements || postsRes.data?.content?.length || 0,
        totalCategories: categoriesRes.data?.length || 0,
        totalUsers: usersRes.data?.length || 0,
      });

      // Recent 5 posts
      const posts = postsRes.data?.content || [];
      setRecentPosts(posts.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getUserRole = () => {
    if (!user?.roles || user.roles.length === 0) return 'USER';
    const role = user.roles.find(r => r.name === 'ADMIN');
    return role ? 'ADMIN' : 'USER';
  };

  if (loading) return <Loading />;

  return (
    <Container>
      <h2 className="mb-4">📊 Dashboard</h2>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h5>📝 Total Posts</h5>
              <h2 className="text-primary">{stats.totalPosts}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h5>📂 Categories</h5>
              <h2 className="text-success">{stats.totalCategories}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h5>👥 Users</h5>
              <h2 className="text-info">{stats.totalUsers}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Welcome + Quick Actions */}
      <Row>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <h5 className="mb-0 me-2">Welcome, {user?.name}!</h5>
                <Badge bg={isAdmin ? 'danger' : 'primary'} pill>
                  {getUserRole()}
                </Badge>
              </div>
              <p className="text-muted small">{user?.email}</p>
              <Link to="/profile" className="btn btn-outline-primary btn-sm w-100">
                Edit Profile
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5>Quick Actions</h5>
              <div className="d-grid gap-2">
                <Link to="/posts/create" className="btn btn-primary">
                  + Create New Post
                </Link>
                <Link to="/categories" className="btn btn-outline-secondary">
                  Manage Categories
                </Link>
                {isAdmin && (
                  <Link to="/users" className="btn btn-outline-danger">
                    👥 Manage Users (Admin Only)
                  </Link>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Posts */}
      <Row className="mt-4">
        <Col>
          <Card className="shadow-sm">
            <Card.Body>
              <h5>📰 Recent Posts</h5>
              {recentPosts.length === 0 ? (
                <p className="text-muted">No posts yet. Create your first post!</p>
              ) : (
                <ListGroup variant="flush">
                  {recentPosts.map((post) => (
                    <ListGroup.Item key={post.postId} className="d-flex justify-content-between align-items-center">
                      <div>
                        <Link to={`/posts/${post.postId}`} className="fw-bold">
                          {post.title}
                        </Link>
                        <br />
                        <small className="text-muted">
                          {new Date(post.addedDate).toLocaleDateString()} · {post.category?.categoryTitle || 'Uncategorized'}
                        </small>
                      </div>
                      <Badge bg="secondary">{post.user?.name || 'Unknown'}</Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
              <div className="mt-2">
                <Link to="/posts" className="btn btn-sm btn-outline-primary">View All Posts</Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;