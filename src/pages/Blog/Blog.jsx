import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './Blog.css'

const Blog = () => {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const posts = [
    {
      id: 1,
      title: '10 Tips for a Healthy Heart',
      excerpt: 'Learn essential lifestyle changes and habits that can significantly improve your cardiovascular health.',
      author: 'Dr. Sarah Johnson',
      date: '2025-11-15',
      category: 'Cardiology',
      readTime: '5 min read',
      image: '❤️'
    },
    {
      id: 2,
      title: 'Understanding Telemedicine: A Complete Guide',
      excerpt: 'Everything you need to know about virtual healthcare and how it can benefit you and your family.',
      author: 'Dr. Michael Chen',
      date: '2025-11-12',
      category: 'Technology',
      readTime: '7 min read',
      image: '📱'
    },
    {
      id: 3,
      title: 'Mental Health Awareness in Modern Times',
      excerpt: 'The importance of mental health care and how to recognize when you need professional help.',
      author: 'Dr. Emily Davis',
      date: '2025-11-10',
      category: 'Mental Health',
      readTime: '6 min read',
      image: '🧠'
    },
    {
      id: 4,
      title: 'Nutrition Myths Debunked',
      excerpt: 'Common misconceptions about diet and nutrition explained by healthcare professionals.',
      author: 'Dr. James Wilson',
      date: '2025-11-08',
      category: 'Nutrition',
      readTime: '8 min read',
      image: '🥗'
    },
    {
      id: 5,
      title: 'The Future of AI in Healthcare',
      excerpt: 'How artificial intelligence is transforming medical diagnosis and patient care.',
      author: 'John Smith',
      date: '2025-11-05',
      category: 'Technology',
      readTime: '10 min read',
      image: '🤖'
    },
    {
      id: 6,
      title: 'Preventive Care: Your Best Investment',
      excerpt: 'Why regular check-ups and preventive screenings are crucial for long-term health.',
      author: 'Dr. Lisa Anderson',
      date: '2025-11-01',
      category: 'General Health',
      readTime: '5 min read',
      image: '🩺'
    }
  ]

  const categories = ['all', 'Cardiology', 'Technology', 'Mental Health', 'Nutrition', 'General Health']

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="blog-page">
      <div className="page-header">
        <div className="container">
          <h1>Health Blog</h1>
          <p>Expert insights, health tips, and medical news</p>
        </div>
      </div>

      <div className="container">
        <div className="blog-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All Articles' : category}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredPosts.map(post => (
            <Card key={post.id} hover>
              <div className="blog-card">
                <div className="blog-image">{post.image}</div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="category-tag">{post.category}</span>
                    <span className="read-time">{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-footer">
                    <div className="author-info">
                      <span className="author">{post.author}</span>
                      <span className="date">{post.date}</span>
                    </div>
                    <Button 
                      size="small" 
                      variant="outline"
                      onClick={() => navigate(`/blog/${post.id}`)}
                    >
                      Read More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="no-posts">
            <p>No articles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Blog

