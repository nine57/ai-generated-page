import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import './Posts.css';

type Post = { id: number; title: string; content: string; created_at: string };

const Posts: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await apiService.listPosts();
      const data: any = res.data;
      const items: Post[] = Array.isArray(data) ? data : (data?.results ?? []);
      setPosts(items);
      setError(null);
    } catch (e) {
      setError('게시글을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('제목과 내용을 입력하세요.');
      return;
    }
    try {
      setLoading(true);
      await apiService.createPost(title, content);
      setTitle('');
      setContent('');
      await fetchPosts();
    } catch (e) {
      setError('게시글 작성에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="posts">
      <div className="posts-container">
        <h1>게시글</h1>
        <form className="post-form" onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="내용"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit" disabled={loading}>작성</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>로딩 중...</p>
        ) : (
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.id} className="post-item">
                <Link to={`/posts/${p.id}`} className="post-title">{p.title}</Link>
                <div className="post-date">{new Date(p.created_at).toLocaleString()}</div>
                <p className="post-excerpt">{p.content.slice(0, 120)}{p.content.length > 120 ? '...' : ''}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Posts;


