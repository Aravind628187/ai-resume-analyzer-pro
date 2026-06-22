import "../App.css";
import ScoreRing from "./ScoreRing";

function ResumeAnalysis({ result }) {
  if (!result) return null;

  return (
    <section className="ra-results-screen">
      <div className="ra-results-content">

        {/* HERO SECTION */}

        <div className="ra-score-hero-card">

          <div className="ra-score-left">
            <ScoreRing score={result.score} />
          </div>

          <div className="ra-score-right">

            <div className="ra-status-badge">
              ATS ANALYSIS REPORT
            </div>

            <h1 className="ra-main-rating">
              {result.rating}
            </h1>

            <p className="ra-summary">
              Your resume has been analyzed against ATS
              standards and recruiter expectations.
            </p>

            {/* ATS METRICS */}

            <div className="ra-stats-grid">

              <div className="ra-stat-card">
                <h2>{result.structureScore}%</h2>
                <span>Format & Structure</span>
              </div>

              <div className="ra-stat-card">
                <h2>{result.keywordMatch}%</h2>
                <span>Keywords</span>
              </div>

              <div className="ra-stat-card">
                <h2>{result.experienceScore}%</h2>
                <span>Experience Impact</span>
              </div>

              <div className="ra-stat-card">
                <h2>{result.completenessScore}%</h2>
                <span>Completeness</span>
              </div>

            </div>

          </div>

        </div>

        {/* SKILLS SECTION */}

        <div className="ra-grid-two">

          <div className="ra-card">

            <div className="ra-card-header">
              <h3>Skills Found</h3>
            </div>

            <div className="ra-tags">

              {result.skills.length > 0 ? (
                result.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="ra-tag success"
                  >
                    ✓ {skill}
                  </span>
                ))
              ) : (
                <p>No skills detected.</p>
              )}

            </div>

          </div>

          <div className="ra-card">

            <div className="ra-card-header">
              <h3>Missing Skills</h3>
            </div>

            <div className="ra-tags">

              {result.missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="ra-tag danger"
                >
                  ✕ {skill}
                </span>
              ))}

            </div>

          </div>

        </div>

        {/* WHAT'S WORKING */}

        <div className="ra-card">

          <div className="ra-card-header">
            <h3>What's Working</h3>
          </div>

          <div className="ra-suggestions">

            {result.skills.length > 0 && (
              <div className="ra-success-box">
                ✅ Good technical skills detected
              </div>
            )}

            {result.experienceScore >= 75 && (
              <div className="ra-success-box">
                ✅ Projects section found
              </div>
            )}

            {result.structureScore >= 80 && (
              <div className="ra-success-box">
                ✅ Resume structure looks ATS friendly
              </div>
            )}

            {result.completenessScore >= 70 && (
              <div className="ra-success-box">
                ✅ Resume contains important sections
              </div>
            )}

          </div>

        </div>

        {/* RECRUITER SUGGESTIONS */}

        <div className="ra-card">

          <div className="ra-card-header">
            <h3>Recruiter Suggestions</h3>
          </div>

          {result.suggestions.length > 0 ? (

            <div className="ra-suggestions">

              {result.suggestions.map(
                (suggestion, index) => (
                  <div
                    key={index}
                    className="ra-suggestion-item"
                  >
                    <div className="ra-icon-box">
                      ▲
                    </div>

                    <div>
                      <span className="ra-label">
                        IMPROVE
                      </span>

                      <p>{suggestion}</p>
                    </div>
                  </div>
                )
              )}

            </div>

          ) : (

            <div className="ra-success-box">
              🎉 Excellent Resume! No major
              improvements required.
            </div>

          )}

        </div>

        {/* INTERVIEW QUESTIONS */}

        <div className="ra-card">

          <div className="ra-card-header">
            <h3>Interview Questions</h3>
          </div>

          <div className="ra-questions">

            {result.interviewQuestions.map(
              (question, index) => (
                <div
                  key={index}
                  className="ra-question-item"
                >
                  <div className="ra-question-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                  <div className="ra-question-text">
                    {question}
                  </div>
                </div>
              )
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default ResumeAnalysis;