import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/site';

export const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showArchive, setShowArchive] = useState(false);
  useEffect(() => {
    document.title = 'Seif Otefa | Writing';
    return () => { document.title = 'Seif Otefa'; };
  }, []);


  const categories = ['all', 'project', 'experience', 'competition', 'writing'];

  const byCategory = (post) => selectedCategory === 'all' || post.category === selectedCategory;
  const byDate = (a, b) => new Date(b.date) - new Date(a.date);
  const filteredPosts = blogPosts.filter(p => !p.archived).filter(byCategory).sort(byDate);
  const archivedPosts = blogPosts.filter(p => p.archived).filter(byCategory).sort(byDate);

  const PostRow = ({ post, muted }) => (
    <Link to={post.link} className={`post-row ${muted ? 'muted' : ''}`}>
      <span className="post-row-head">
        <span className="post-row-title">{post.title}</span>
        <span className="meta">{post.displayDate}</span>
      </span>
      <span className="post-row-sum">{post.summary}</span>
    </Link>
  );

  return (
    <>
      <h1 className="page-title">Writing</h1>
      <p className="lede">Projects, experiences, and learnings from competitions and internships.</p>

      <div className="filter" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      <div>{filteredPosts.map((post) => <PostRow key={post.link} post={post} />)}</div>

      {filteredPosts.length === 0 && archivedPosts.length === 0 && (
        <p className="meta">no posts in this category.</p>
      )}

      {archivedPosts.length > 0 && (
        <>
          <button type="button" className="toggle" aria-expanded={showArchive} onClick={() => setShowArchive((v) => !v)}>
            archive ({archivedPosts.length}) {showArchive ? '↑' : '↓'}
          </button>
          {showArchive && (
            <div style={{ marginTop: 10 }}>{archivedPosts.map((post) => <PostRow key={post.link} post={post} muted />)}</div>
          )}
        </>
      )}
    </>
  );
};
