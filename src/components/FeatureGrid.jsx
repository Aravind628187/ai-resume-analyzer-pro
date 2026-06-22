const features = [
  {
    icon: '📊',
    title: 'ATS score',
    desc: 'Industry-standard resume evaluation against real ATS parsing rules.',
  },
  {
    icon: '🔧',
    title: 'Skill analysis',
    desc: 'Detect present strengths and flag critical missing skills for your target role.',
  },
  {
    icon: '🤖',
    title: 'AI insights',
    desc: 'Smart, recruiter-level recommendations to strengthen your application.',
  },
  {
    icon: '💼',
    title: 'Interview prep',
    desc: 'Predict the questions recruiters are most likely to ask based on your resume.',
  },
];

export default function FeatureGrid() {
  return (
    <div className="ra-features">
      {features.map((f) => (
        <div key={f.title} className="ra-feat-card">
          <div className="ra-feat-icon">{f.icon}</div>
          <div className="ra-feat-title">{f.title}</div>
          <div className="ra-feat-desc">{f.desc}</div>
        </div>
      ))}
    </div>
  );
}