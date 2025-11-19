import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '../../components/Button/Button'
import Card from '../../components/Card/Card'
import './BlogDetail.css'

const BlogDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock data - in real app, fetch from API
  const post = {
    id: 1,
    title: '10 Tips for a Healthy Heart',
    author: 'Dr. Sarah Johnson',
    authorRole: 'Cardiologist, 15 years experience',
    date: '2025-11-15',
    category: 'Cardiology',
    readTime: '5 min read',
    image: '❤️',
    content: `
      <h2>Introduction</h2>
      <p>Heart health is one of the most critical aspects of overall wellness. Cardiovascular disease remains the leading cause of death worldwide, but the good news is that many heart problems are preventable through lifestyle changes and healthy habits.</p>
      
      <h2>1. Maintain a Balanced Diet</h2>
      <p>Eating a heart-healthy diet rich in fruits, vegetables, whole grains, and lean proteins can significantly reduce your risk of heart disease. Limit saturated fats, trans fats, sodium, and added sugars.</p>
      
      <h2>2. Exercise Regularly</h2>
      <p>Aim for at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous aerobic activity per week. Regular exercise strengthens your heart muscle and improves circulation.</p>
      
      <h2>3. Manage Stress</h2>
      <p>Chronic stress can contribute to heart disease. Practice stress-reduction techniques such as meditation, deep breathing, yoga, or engaging in hobbies you enjoy.</p>
      
      <h2>4. Get Quality Sleep</h2>
      <p>Poor sleep is linked to higher risk of heart disease. Aim for 7-9 hours of quality sleep each night. Maintain a consistent sleep schedule and create a relaxing bedtime routine.</p>
      
      <h2>5. Quit Smoking</h2>
      <p>Smoking is one of the most significant risk factors for heart disease. If you smoke, quitting is the best thing you can do for your heart health.</p>
      
      <h2>6. Limit Alcohol</h2>
      <p>If you drink alcohol, do so in moderation. Excessive alcohol consumption can lead to high blood pressure and heart failure.</p>
      
      <h2>7. Monitor Your Numbers</h2>
      <p>Keep track of your blood pressure, cholesterol levels, and blood sugar. Regular monitoring helps catch potential problems early.</p>
      
      <h2>8. Maintain a Healthy Weight</h2>
      <p>Being overweight or obese increases your risk of heart disease. Even a small amount of weight loss can have significant benefits for your heart.</p>
      
      <h2>9. Stay Hydrated</h2>
      <p>Proper hydration helps your heart pump blood more easily through your blood vessels. Aim for 8 glasses of water per day.</p>
      
      <h2>10. Regular Check-ups</h2>
      <p>Schedule regular visits with your healthcare provider. Early detection and management of risk factors can prevent serious heart problems.</p>
      
      <h2>Conclusion</h2>
      <p>Taking care of your heart doesn't require drastic changes. Small, consistent steps toward a healthier lifestyle can make a significant difference in your cardiovascular health. Start with one or two changes and gradually incorporate more as they become habits.</p>
    `
  }

  const relatedPosts = [
    { id: 2, title: 'Understanding Blood Pressure', category: 'Cardiology' },
    { id: 3, title: 'The Mediterranean Diet for Heart Health', category: 'Nutrition' },
    { id: 4, title: 'Exercise and Your Heart', category: 'General Health' }
  ]

  return (
    <div className="blog-detail-page">
      <div className="container">
        <Button 
          variant="outline" 
          size="small"
          onClick={() => navigate('/blog')}
          className="back-btn"
        >
          ← Back to Blog
        </Button>

        <article className="blog-article">
          <Card>
            <div className="article-header">
              <div className="article-meta">
                <span className="category-tag">{post.category}</span>
                <span className="read-time">{post.readTime}</span>
              </div>
              <h1>{post.title}</h1>
              <div className="article-author">
                <div className="author-avatar">👨‍⚕️</div>
                <div className="author-details">
                  <h4>{post.author}</h4>
                  <p>{post.authorRole}</p>
                  <span className="article-date">Published on {post.date}</span>
                </div>
              </div>
            </div>

            <div className="article-featured-image">
              {post.image}
            </div>

            <div 
              className="article-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="article-footer">
              <div className="article-tags">
                <strong>Tags:</strong>
                <span className="tag">Heart Health</span>
                <span className="tag">Prevention</span>
                <span className="tag">Wellness</span>
              </div>
              <div className="article-share">
                <strong>Share:</strong>
                <button className="share-btn">📘 Facebook</button>
                <button className="share-btn">🐦 Twitter</button>
                <button className="share-btn">🔗 LinkedIn</button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="author-bio">
              <h3>About the Author</h3>
              <div className="bio-content">
                <div className="bio-avatar">👨‍⚕️</div>
                <div>
                  <h4>{post.author}</h4>
                  <p>
                    Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience 
                    in treating heart conditions. She is passionate about preventive cardiology and patient 
                    education.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="related-posts">
            <h3>Related Articles</h3>
            <div className="related-grid">
              {relatedPosts.map(relatedPost => (
                <Card key={relatedPost.id} hover>
                  <div 
                    className="related-post-card"
                    onClick={() => navigate(`/blog/${relatedPost.id}`)}
                  >
                    <span className="category-tag">{relatedPost.category}</span>
                    <h4>{relatedPost.title}</h4>
                    <span className="read-more">Read More →</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default BlogDetail

