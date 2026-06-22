export default function Hero({ onAnalyzeClick }) {
  return (
    <section className="ra-hero">
      <div className="ra-hero-left">
        <div className="ra-hero-eyebrow">
          <span className="ra-hero-eyebrow-line" />
          AI-powered ATS analysis
        </div>

        <h1>
          See your resume the way an <em>ATS does.</em>
        </h1>

        <p className="ra-hero-sub">
          Upload your resume and get an ATS score, skill gap analysis,
          recruiter-level insights, and likely interview questions — in under
          a minute.
        </p>

        <div className="ra-hero-cta">
          <button className="ra-btn-primary" onClick={onAnalyzeClick}>
            Analyze my resume <span>→</span>
          </button>
          <span className="ra-hero-trust">
            <span className="ra-hero-trust-check">✓</span> Instant results
          </span>
        </div>
      </div>

      {/* Preview card */}
      <div className="ra-hero-preview">
        <div className="ra-preview-header">
          <div className="ra-preview-dots">
            <div className="ra-preview-dot" style={{ background: '#ef4444' }} />
            <div className="ra-preview-dot" style={{ background: '#f59e0b' }} />
            <div className="ra-preview-dot" style={{ background: '#10b981' }} />
          </div>
          <div className="ra-preview-title">Resume Scanner · PDF Ready</div>
        </div>

        <div className="ra-skeleton" style={{ width: '88%' }} />
        <div className="ra-skeleton" style={{ width: '95%' }} />
        <div className="ra-skeleton" style={{ width: '72%' }} />
        <div className="ra-skeleton" style={{ width: '90%', marginTop: '6px' }} />
        <div className="ra-skeleton" style={{ width: '55%' }} />
        <div className="ra-skeleton" style={{ width: '85%', marginTop: '6px' }} />

        <div className="ra-preview-score-row">
          <div className="ra-preview-score">
            <div className="ra-preview-score-label">ATS Score</div>
            <div className="ra-preview-score-val">87</div>
          </div>
          <div className="ra-preview-tags">
            {['React', 'Node.js', 'Java', 'Docker', 'SQL', 'AWS'].map((tag, i) => (
              <span
                key={tag}
                className={`ra-preview-tag ${i % 3 !== 2 ? 'match' : ''}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}