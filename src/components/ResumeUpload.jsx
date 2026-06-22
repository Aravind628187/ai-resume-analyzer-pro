import { useState, useRef, useCallback } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;
import {
  FiUploadCloud,
  FiFile,
  FiX,
  FiArrowRight,
  FiCheckCircle,
  FiZap,
  FiShield,
  FiBarChart2,
  FiTool,
  FiCpu,
  FiBriefcase,
} from "react-icons/fi";
import "../App.css";

const CHECKLIST = [
  {
    icon: FiBarChart2,
    title: "ATS score",
    description: "Industry-standard resume evaluation",
  },
  {
    icon: FiTool,
    title: "Skill analysis",
    description: "Detect strengths and missing skills",
  },
  {
    icon: FiCpu,
    title: "AI insights",
    description: "Smart, recruiter-level recommendations",
  },
  {
    icon: FiBriefcase,
    title: "Interview prep",
    description: "Predict likely recruiter questions",
  },
];

function ResumeUpload({ onAnalyze }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const panelRef = useRef(null);
  const [pdfText, setPdfText] = useState("");

  const isValidFile = (file) => file && file.type === "application/pdf";

  const formatFileSize = (bytes) => {
    if (!bytes) return "";
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(0)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  const acceptFile = async (file) => {
  if (!isValidFile(file)) {
    setErrors((prev) => ({
      ...prev,
      file: "Please upload PDF file",
    }));
    return;
  }

  setFileName(file.name);
  setFileSize(file.size);

  const reader = new FileReader();

  reader.onload = async function () {
    const typedArray = new Uint8Array(reader.result);

    const pdf = await pdfjsLib.getDocument({
      data: typedArray,
    }).promise;

    let extractedText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);

      const content =
        await page.getTextContent();

      const pageText = content.items
        .map((item) => item.str)
        .join(" ");

      extractedText += pageText + " ";
    }

    setPdfText(extractedText);

    console.log(
      "PDF TEXT EXTRACTED:",
      extractedText
    );
  };

  reader.readAsArrayBuffer(file);
};

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) acceptFile(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) acceptFile(file);
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeFile = () => {
  setFileName("");
  setFileSize(null);
  setPdfText("");

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};

  const validate = () => {
  const next = {};

  if (!fileName) {

    if (!name.trim()) {
      next.name = "Enter your full name.";
    }

    if (!email.trim()) {
      next.email = "Enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      next.email =
        "Enter a valid email address.";
    }
  }

  if (
    !resumeText.trim() &&
    !fileName
  ) {
    next.resume =
      "Upload a PDF or paste your resume content.";
  }

  setErrors(next);
  return (
    Object.keys(next).length === 0
  );
};

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsAnalyzing(true);
    try {
     await onAnalyze?.(
      name,
      email,
      resumeText || pdfText,
      fileName
    );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const scrollToPanel = () => {
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ra-shell">
      <header className="ra-hero-band">
        <div className="ra-hero-inner">
          <div className="ra-topbar">
            <div className="ra-logo">
              <FiZap aria-hidden="true" />
              Resume Analyzer <span>Pro</span>
            </div>
            <span className="ra-trust-pill">
              <FiShield aria-hidden="true" />
              Free to use · No sign-up required
            </span>
          </div>

          <div className="ra-hero-grid">
            <div className="ra-hero-copy">
              <span className="ra-badge">
                <FiCheckCircle aria-hidden="true" />
                Resume Analyzer Pro
              </span>

              <h1 className="ra-title">See your resume the way an ATS does.</h1>

              <p className="ra-subtitle">
                Upload your resume and get an ATS score, skill gap analysis,
                recruiter-level insights, and interview prep — in under a
                minute.
              </p>

              <div className="ra-hero-actions">
                <button type="button" className="ra-hero-cta" onClick={scrollToPanel}>
                  Analyze my resume
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="ra-preview-card" aria-hidden="true">
  <div className="ra-scan-visual">
    <div className="ra-doc">
      <div className="ra-doc-line ra-doc-line--title" />
      <div className="ra-doc-line" />
      <div className="ra-doc-line" />
      <div className="ra-doc-line ra-doc-line--short" />
      <div className="ra-doc-line" />
      <div className="ra-doc-line ra-doc-line--short" />
      <div className="ra-scan-beam" />
    </div>

    {!fileName ? (
      <>
        <div className="ra-readout ra-readout--1">
          Resume Scanner
        </div>

        <div className="ra-readout ra-readout--2">
          Upload a PDF resume
        </div>

        <div className="ra-readout ra-readout--3">
          Ready to analyze
        </div>
      </>
    ) : (
      <>
        <div className="ra-readout ra-readout--1">
          Resume Uploaded
        </div>

        <div className="ra-readout ra-readout--2">
          {fileName}
        </div>

        <div className="ra-readout ra-readout--3">
          Ready for ATS Scan
        </div>
      </>
    )}
  </div>

  <div className="ra-preview-stats">
    {!fileName ? (
      <>
        <div className="ra-preview-empty">
          Upload your resume to generate ATS insights,
          keyword analysis and recruiter recommendations.
        </div>
      </>
    ) : (
      <>
        <div className="ra-preview-stat">
          <span>Status</span>
          <span className="ra-preview-stat-value">
            Uploaded
          </span>
        </div>

        <div className="ra-preview-stat">
          <span>File Name</span>
          <span className="ra-preview-stat-value">
            {fileName}
          </span>
        </div>
      </>
    )}
  </div>
</div>
          </div>
        </div>
      </header>

      <main className="ra-content">
        <div className="ra-content-grid">
          <section className="ra-panel ra-panel-main" ref={panelRef}>
            <div
              className={`ra-dropzone ${isDragging ? "is-dragging" : ""} ${
                errors.file ? "has-error" : ""
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <FiUploadCloud size={36} className="ra-dropzone-icon" aria-hidden="true" />
              <h3>Upload resume PDF</h3>
              <p>Drag and drop your file here, or click to browse</p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="ra-file-input"
                aria-label="Upload resume PDF"
              />

              {fileName && (
                <div className="ra-file-chip" onClick={(e) => e.stopPropagation()}>
                  <FiFile aria-hidden="true" />
                  <span className="ra-file-name">{fileName}</span>
                  {fileSize != null && (
                    <span className="ra-file-size">{formatFileSize(fileSize)}</span>
                  )}
                  <button
                    type="button"
                    className="ra-file-remove"
                    onClick={removeFile}
                    aria-label="Remove file"
                  >
                    <FiX />
                  </button>
                </div>
              )}
            </div>
            {errors.file && (
              <p className="ra-error" role="alert">
                {errors.file}
              </p>
            )}

            {!fileName && (
  <div className="ra-form-grid">

    <div className="ra-form-group">
      <label htmlFor="ra-name">
        Full name
      </label>

      <input
        id="ra-name"
        type="text"
        placeholder="Aravind Kumar"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        className={
          errors.name
            ? "has-error"
            : ""
        }
      />

      {errors.name && (
        <p className="ra-error">
          {errors.name}
        </p>
      )}
    </div>

    <div className="ra-form-group">
      <label htmlFor="ra-email">
        Email address
      </label>

      <input
        id="ra-email"
        type="email"
        placeholder="aravind@gmail.com"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        className={
          errors.email
            ? "has-error"
            : ""
        }
      />

      {errors.email && (
        <p className="ra-error">
          {errors.email}
        </p>
      )}
    </div>

  </div>
)}

            <div className="ra-form-group">
              <label htmlFor="ra-resume-text">
                Resume content
                <span className="ra-label-hint"> — optional if a PDF is uploaded</span>
              </label>
              <textarea
                id="ra-resume-text"
                rows="8"
                placeholder="Paste your resume content here…"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
              {errors.resume && (
                <p className="ra-error" role="alert">
                  {errors.resume}
                </p>
              )}
            </div>

            <button
              type="button"
              className="ra-analyze-btn"
              onClick={handleSubmit}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <span className="ra-spinner" aria-hidden="true" />
                  Scanning resume…
                </>
              ) : (
                <>
                  Analyze resume
                  <FiArrowRight aria-hidden="true" />
                </>
              )}
            </button>
          </section>

          <aside className="ra-panel ra-panel-side">
            <span className="ra-stage-tag">What you'll get</span>
            <ul className="ra-checklist">
              {CHECKLIST.map(({ icon: Icon, title, description }) => (
                <li className="ra-checklist-item" key={title}>
                  <span className="ra-checklist-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="ra-trust-note">
              <FiShield aria-hidden="true" />
              Free to use, no account required.
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default ResumeUpload;