import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiService } from '../services/apiService';
import './PostDetail.css';

type Post = { id: number; title: string; content: string; created_at: string };
type Comment = { id: number; post: number; content: string; created_at: string };

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const postId = Number(id);
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pRes, cRes] = await Promise.all([
        apiService.getPost(postId),
        apiService.listComments(postId),
      ]);
      setPost(pRes.data);
      const cData: any = cRes.data;
      const cItems: Comment[] = Array.isArray(cData) ? cData : (cData?.results ?? []);
      setComments(cItems);
      setError(null);
    } catch (e) {
      setError('게시글을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isFinite(postId)) return;
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      setLoading(true);
      await apiService.createComment(postId, comment);
      setComment('');
      await fetchData();
    } catch (e) {
      setError('댓글 작성에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !post) return <p>로딩 중...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!post) return null;

  return (
    <div className="post-detail">
      <div className="post-detail-container">
        <h1 className="title">{post.title}</h1>
        <div className="date">{new Date(post.created_at).toLocaleString()}</div>
        <div className="content">{post.content}</div>

        <h2 className="comments-title">댓글</h2>
        <ul className="comment-list">
          {comments.map((c) => (
            <li key={c.id} className="comment-item">
              <div className="comment-date">{new Date(c.created_at).toLocaleString()}</div>
              <div>{c.content}</div>
            </li>
          ))}
        </ul>

        <form className="comment-form" onSubmit={onSubmit}>
          <textarea
            placeholder="댓글을 입력하세요"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button type="submit" disabled={loading}>댓글 등록</button>
        </form>
      </div>
    </div>
  );
};

export default PostDetail;


