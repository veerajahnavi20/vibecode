import React, { useState, useEffect } from 'react';

const LongFormLayout = ({ children, title, subtitle, author, readTime, publishDate }) => {
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', updateReadingProgress);
    return () => window.removeEventListener('scroll', updateReadingProgress);
  }, []);

  return (
    <div className="long-form-layout">
      <style jsx>{`
        .long-form-layout {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          line-height: 1.7;
          color: #2d3748;
          max-width: 800px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .reading-progress {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: #e2e8f0;
          z-index: 1000;
        }

        .reading-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          transition: width 0.3s ease;
        }

        .header {
          padding: 4rem 0 2rem;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 3rem;
        }

        .title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 1rem;
          color: #1a202c;
        }

        .subtitle {
          font-size: 1.25rem;
          color: #4a5568;
          margin-bottom: 2rem;
          font-weight: 400;
        }

        .meta {
          display: flex;
          align-items: center;
          gap: 2rem;
          font-size: 0.9rem;
          color: #718096;
          flex-wrap: wrap;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .author-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(45deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }

        .content {
          font-size: 1.1rem;
          line-height: 1.8;
        }

        .content h2 {
          font-size: 2rem;
          font-weight: 700;
          margin: 3rem 0 1.5rem;
          color: #1a202c;
          border-left: 4px solid #667eea;
          padding-left: 1rem;
        }

        .content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 2.5rem 0 1rem;
          color: #2d3748;
        }

        .content p {
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .content blockquote {
          border-left: 4px solid #667eea;
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: #4a5568;
          background: #f7fafc;
          padding: 1.5rem;
          border-radius: 0 8px 8px 0;
        }

        .content ul, .content ol {
          margin: 1.5rem 0;
          padding-left: 2rem;
        }

        .content li {
          margin-bottom: 0.5rem;
        }

        .content img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 2rem 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .content code {
          background: #f7fafc;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: 'Monaco', 'Menlo', monospace;
          font-size: 0.9em;
        }

        .content pre {
          background: #2d3748;
          color: #e2e8f0;
          padding: 1.5rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 2rem 0;
        }

        .content pre code {
          background: none;
          padding: 0;
          color: inherit;
        }

        .section-break {
          height: 1px;
          background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
          margin: 3rem 0;
        }

        .highlight-box {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 2rem;
          border-radius: 12px;
          margin: 2rem 0;
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.2);
        }

        .highlight-box h3 {
          color: white;
          margin-top: 0;
        }

        .table-of-contents {
          background: #f7fafc;
          padding: 2rem;
          border-radius: 12px;
          margin: 2rem 0;
          border: 1px solid #e2e8f0;
        }

        .table-of-contents h3 {
          margin-top: 0;
          color: #2d3748;
        }

        .table-of-contents ul {
          list-style: none;
          padding: 0;
        }

        .table-of-contents li {
          margin-bottom: 0.5rem;
        }

        .table-of-contents a {
          color: #4a5568;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .table-of-contents a:hover {
          color: #667eea;
        }

        .floating-toc {
          position: fixed;
          top: 50%;
          right: 2rem;
          transform: translateY(-50%);
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          max-width: 250px;
          z-index: 100;
        }

        .floating-toc h4 {
          margin: 0 0 1rem;
          font-size: 0.9rem;
          color: #4a5568;
        }

        .floating-toc ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .floating-toc li {
          margin-bottom: 0.5rem;
        }

        .floating-toc a {
          font-size: 0.8rem;
          color: #718096;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .floating-toc a:hover {
          color: #667eea;
        }

        @media (max-width: 768px) {
          .long-form-layout {
            padding: 0 1rem;
          }

          .title {
            font-size: 2rem;
          }

          .meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .floating-toc {
            display: none;
          }
        }
      `}</style>

      <div className="reading-progress">
        <div 
          className="reading-progress-bar" 
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <header className="header">
        <h1 className="title">{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        
        <div className="meta">
          {author && (
            <div className="meta-item">
              <div className="author-avatar">
                {author.charAt(0).toUpperCase()}
              </div>
              <span>{author}</span>
            </div>
          )}
          {publishDate && (
            <div className="meta-item">
              📅 {new Date(publishDate).toLocaleDateString()}
            </div>
          )}
          {readTime && (
            <div className="meta-item">
              ⏱️ {readTime} min read
            </div>
          )}
        </div>
      </header>

      <div className="content">
        {children}
      </div>
    </div>
  );
};

export default LongFormLayout;