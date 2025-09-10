import React, { useEffect, useRef, useState } from 'react';
import { apiService } from '../services/apiService';
import './Album.css';

type PhotoItem = { id: number; title: string; image: string; created_at: string };

const Album: React.FC = () => {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchPhotos = async () => {
    try {
      setLoading(true);
      const res = await apiService.getPhotos();
      const results = (res.data as any).results ?? res.data; // DRF pagination 대비
      setPhotos(results as PhotoItem[]);
      setError(null);
    } catch (e) {
      setError('사진 목록을 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const onUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setError('업로드할 파일을 선택하세요.');
      return;
    }
    try {
      setLoading(true);
      await apiService.uploadPhoto(file, title || undefined);
      setTitle('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      await fetchPhotos();
    } catch (e) {
      setError('업로드에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="album">
      <div className="album-container">
        <h1>앨범</h1>
        <form className="upload-form" onSubmit={onUpload}>
          <input
            type="text"
            placeholder="제목 (선택)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input type="file" ref={fileInputRef} accept="image/*" />
          <button type="submit" disabled={loading}>업로드</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p>로딩 중...</p>
        ) : (
          <div className="grid">
            {photos.map((p) => (
              <div key={p.id} className="card">
                <img src={p.image} alt={p.title || `photo-${p.id}`} />
                <div className="meta">
                  <div className="title">{p.title || '제목 없음'}</div>
                  <div className="date">{new Date(p.created_at).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Album;


