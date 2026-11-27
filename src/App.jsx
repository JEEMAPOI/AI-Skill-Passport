 
import { useEffect, useState } from "react";
import "./App.css";

const initialProfile = {
  fullName: "Abdirahman Yahye Iman",
  country: "Kenya",
  location: "Garissa",
  headline: "Aspiring Software Developer",
  experience: "0",
  bio: "I am an aspiring software developer currently learning programming, web development, Python, and database management. I am building practical projects to develop my technical skills and gain experience."
};

const initialSkills = [
  { name: "Python", level: "Beginner" },
  { name: "HTML", level: "Beginner" }
];

const initialQualifications = [
  {
    name: "High School Certificate",
    institution: "secondary school",
    year: "2018"
  }
];

const initialProjects = [
  {
    name: "SpendWise",
    description:
      "A money management application that helps users track their budget, expenses, and remaining balance.",
    link: "https://github.com/JEEMAPOI/SpendWise"
  }
];

const initialCredentials = [
  {
    id: 1795779779430,
    name: "Secondary School Certificate",
    country: "KENYA",
    institution: "Hagadera Secondary school",
    level: "High School",
    year: "2018",
    documents: ["Certificate", "Academic transcript"]
  }
];

const initialAssessment = {
  score: 5,
  total: 6,
  percentage: 83,
  level: "Advanced",
  date: "11/26/2026"
};

const pathways = {
  "Data Analyst": {
    skills: ["Python", "Excel", "SQL", "Power BI", "Statistics"],
    recommendations: [
      "Learn spreadsheet skills using Microsoft Excel.",
      "Practise SQL queries and database management.",
      "Learn data visualisation using Power BI.",
      "Build data analysis projects and publish them on GitHub."
    ]
  },
  "Software Developer": {
    skills: ["Python", "JavaScript", "Git", "Problem Solving"],
    recommendations: [
      "Practise Python programming.",
      "Learn JavaScript and software development fundamentals.",
      "Use Git and GitHub to manage projects.",
      "Build and publish practical software projects."
    ]
  },
  "Web Developer": {
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    recommendations: [
      "Practise HTML page structure.",
      "Learn CSS styling and responsive design.",
      "Learn JavaScript for interactive websites.",
      "Build and publish websites."
    ]
  }
};

const questions = [
  {
    category: "Python",
    question: "Which keyword defines a function in Python?",
    options: ["function", "def", "fun", "create"],
    answer: "def"
  },
  {
    category: "Python",
    question: "Which Python data type stores multiple values in order?",
    options: ["int", "bool", "list", "float"],
    answer: "list"
  },
  {
    category: "HTML",
    question: "Which HTML tag creates a paragraph?",
    options: ["<h1>", "<p>", "<div>", "<br>"],
    answer: "<p>"
  },
  {
    category: "HTML",
    question: "Which HTML attribute provides a link destination?",
    options: ["src", "href", "alt", "class"],
    answer: "href"
  },
  {
    category: "JavaScript",
    question: "Which keyword declares a variable in JavaScript?",
    options: ["let", "print", "echo", "define"],
    answer: "let"
  },
  {
    category: "JavaScript",
    question: "Which method displays a message in the console?",
    options: ["show()", "console.log()", "display()", "message()"],
    answer: "console.log()"
  }
];

function useSavedData(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [profile, setProfile] = useSavedData("candidateProfile", initialProfile);
  const [skills, setSkills] = useSavedData("candidateSkills", initialSkills);
  const [qualifications, setQualifications] = useSavedData("candidateQualifications", initialQualifications);
  const [projects, setProjects] = useSavedData("candidateProjects", initialProjects);
  const [assessmentResult, setAssessmentResult] = useSavedData("assessmentResult", initialAssessment);
  const [credentials, setCredentials] = useSavedData("candidateCredentialMappings", initialCredentials);
  const [careerGoal, setCareerGoal] = useSavedData("candidateCareerGoal", "Data Analyst");

  const [skillName, setSkillName] = useState("");
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [qualification, setQualification] = useState({ name: "", institution: "", year: "" });
  const [project, setProject] = useState({ name: "", description: "", link: "" });
  const [credential, setCredential] = useState({
    name: "",
    country: "KENYA",
    institution: "",
    level: "High School",
    year: "",
    documents: []
  });

  const [answers, setAnswers] = useState({});
  const [githubUsername, setGithubUsername] = useState("JEEMAPOI");
  const [githubData, setGithubData] = useState(null);
  const [githubRepos, setGithubRepos] = useState([]);
  const [githubError, setGithubError] = useState("");
  const [loadingGithub, setLoadingGithub] = useState(false);
  const [passportLink, setPassportLink] = useState("");
  const [notice, setNotice] = useState("");

  // Restore records from an old Digital Passport URL.
  useEffect(() => {
    const hash = window.location.hash;

    if (!hash.startsWith("#passport=")) return;

    try {
      const data = JSON.parse(
        decodeURIComponent(hash.slice("#passport=".length))
      );

      if (data.profile) setProfile(data.profile);
      if (Array.isArray(data.skills)) setSkills(data.skills);
      if (Array.isArray(data.qualifications)) setQualifications(data.qualifications);
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (data.assessmentResult) setAssessmentResult(data.assessmentResult);
      if (Array.isArray(data.credentialMappings)) setCredentials(data.credentialMappings);
      if (data.careerGoal) setCareerGoal(data.careerGoal);

      window.history.replaceState({}, "", window.location.pathname);
      setNotice("Your previous Digital Passport records have been restored.");
    } catch (error) {
      console.error("Passport restoration failed:", error);
      setNotice("Could not restore the passport data.");
    }
  }, []);

  const selectedPathway = pathways[careerGoal] || pathways["Data Analyst"];

  const matchedSkills = selectedPathway.skills.filter(required =>
    skills.some(skill => skill.name.toLowerCase() === required.toLowerCase())
  );

  const missingSkills = selectedPathway.skills.filter(required =>
    !skills.some(skill => skill.name.toLowerCase() === required.toLowerCase())
  );

  const skillPercentage = Math.round(
    (matchedSkills.length / selectedPathway.skills.length) * 100
  );

  function saveProfile(event) {
    event.preventDefault();
    setNotice("Professional profile saved successfully.");
  }

  function addSkill(event) {
    event.preventDefault();
    if (!skillName.trim()) return;

    setSkills([...skills, { name: skillName.trim(), level: skillLevel }]);
    setSkillName("");
    setNotice("Skill added.");
  }

  function addQualification(event) {
    event.preventDefault();
    if (!qualification.name.trim()) return;

    setQualifications([...qualifications, qualification]);
    setQualification({ name: "", institution: "", year: "" });
    setNotice("Qualification added.");
  }

  function addProject(event) {
    event.preventDefault();
    if (!project.name.trim()) return;

    setProjects([...projects, project]);
    setProject({ name: "", description: "", link: "" });
    setNotice("Project added.");
  }

  function addCredential(event) {
    event.preventDefault();
    if (!credential.name.trim()) return;

    setCredentials([
      ...credentials,
      { ...credential, id: Date.now() }
    ]);

    setCredential({
      name: "",
      country: "KENYA",
      institution: "",
      level: "High School",
      year: "",
      documents: []
    });

    setNotice("Credential record saved. It is not officially verified.");
  }

  function toggleDocument(documentName) {
    setCredential(previous => ({
      ...previous,
      documents: previous.documents.includes(documentName)
        ? previous.documents.filter(item => item !== documentName)
        : [...previous.documents, documentName]
    }));
  }

  function submitAssessment(event) {
    event.preventDefault();

    const score = questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    const percentage = Math.round((score / questions.length) * 100);

    const result = {
      score,
      total: questions.length,
      percentage,
      level: percentage >= 80 ? "Advanced" : percentage >= 50 ? "Intermediate" : "Beginner",
      date: new Date().toLocaleDateString()
    };

    setAssessmentResult(result);
    setNotice("Assessment completed. Your result has been saved.");
  }

  async function analyzeGithub(event) {
    event.preventDefault();
    setLoadingGithub(true);
    setGithubError("");
    setGithubData(null);
    setGithubRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(githubUsername)}`
      );

      if (!response.ok) throw new Error("GitHub user not found.");

      const user = await response.json();

      const reposResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?per_page=100&sort=updated`
      );

      if (!reposResponse.ok) throw new Error("Could not load repositories.");

      const repos = await reposResponse.json();

      setGithubData(user);
      setGithubRepos(repos);
    } catch (error) {
      setGithubError(error.message || "GitHub analysis failed.");
    } finally {
      setLoadingGithub(false);
    }
  }

  const languageCounts = githubRepos.reduce((counts, repo) => {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
    return counts;
  }, {});

  function generatePassport() {
    const data = {
      profile,
      skills,
      qualifications,
      projects,
      assessmentResult,
      credentialMappings: credentials,
      careerGoal,
      github: githubData
        ? {
            login: githubData.login,
            publicRepos: githubData.public_repos
          }
        : null,
      createdAt: new Date().toLocaleDateString()
    };

    const link =
      `${window.location.origin}${window.location.pathname}#passport=` +
      encodeURIComponent(JSON.stringify(data));

    setPassportLink(link);
    setNotice("Digital Passport generated. Share the link carefully.");
  }

  const sectionStyle = {
    background: "white",
    padding: "24px",
    borderRadius: "12px",
    marginBottom: "22px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
  };

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "11px",
    margin: "8px 0 15px",
    border: "1px solid #ccd5e0",
    borderRadius: "7px",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    padding: "11px 18px",
    background: "#1769aa",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    margin: "5px 5px 5px 0"
  };

  function removeItem(setter, list, index) {
    setter(list.filter((_, i) => i !== index));
  }

  return (
    <div style={{ background: "#f3f6fa", minHeight: "100vh", color: "#243447" }}>
      <header style={{ background: "#123e68", color: "white", padding: "22px 5%" }}>
        <h1>AI Skill Passport</h1>
        <p>Your skills deserve an opportunity.</p>
      </header>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px 4%" }}>
        <aside style={{ background: "white", padding: "18px", borderRadius: "12px", minWidth: "190px", flex: "1 1 190px", alignSelf: "flex-start" }}>
          <h3>My Passport</h3>
          {[
            ["Overview", "overview"],
            ["My Profile", "profile"],
            ["My Qualifications", "qualifications"],
            ["My Skills", "skills"],
            ["My Projects", "projects"],
            ["GitHub Analysis", "github"],
            ["Skills Assessment", "assessment"],
            ["Credential Mapping", "credentials"],
            ["Bridging Pathways", "pathways"],
            ["AI Career Recommendations", "recommendations"],
            ["My Digital Passport", "passport"],
            ["Settings", "settings"]
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} style={{ display: "block", padding: "9px 4px", color: "#1769aa", textDecoration: "none" }}>
              {label}
            </a>
          ))}
        </aside>

        <main style={{ flex: "4 1 600px", minWidth: "280px" }}>
          {notice && (
            <div style={{ ...sectionStyle, background: "#e7f5ec", color: "#176b37" }}>
              {notice}
              <button style={{ ...buttonStyle, float: "right" }} onClick={() => setNotice("")}>Close</button>
            </div>
          )}

          <section id="overview" style={sectionStyle}>
            <h1>Welcome to AI Skill Passport</h1>
            <p>Build your professional identity, showcase your skills and connect your experience to new opportunities.</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {[
                ["Skills", skills.length],
                ["Qualifications", qualifications.length],
                ["Projects", projects.length],
                ["Assessment", assessmentResult ? `${assessmentResult.percentage}%` : "Not taken"]
              ].map(([label, value]) => (
                <div key={label} style={{ background: "#edf4fb", padding: "18px", borderRadius: "9px", flex: "1 1 120px" }}>
                  <strong>{label}</strong>
                  <h2>{value}</h2>
                </div>
              ))}
            </div>
          </section>

          <section id="profile" style={sectionStyle}>
            <h2>My Professional Profile</h2>
            <form onSubmit={saveProfile}>
              {[
                ["fullName", "Full Name"],
                ["country", "Country"],
                ["location", "Location"],
                ["headline", "Professional Headline"],
                ["experience", "Years of Experience"]
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input style={inputStyle} value={profile[key] || ""} onChange={e => setProfile({ ...profile, [key]: e.target.value })} />
                </label>
              ))}
              <label>
                Biography
                <textarea style={inputStyle} rows="4" value={profile.bio || ""} onChange={e => setProfile({ ...profile, bio: e.target.value })} />
              </label>
              <button style={buttonStyle}>Save Profile</button>
            </form>
          </section>

          <section id="skills" style={sectionStyle}>
            <h2>My Skills</h2>
            <form onSubmit={addSkill}>
              <label>Skill Name<input style={inputStyle} value={skillName} onChange={e => setSkillName(e.target.value)} required /></label>
              <label>Skill Level
                <select style={inputStyle} value={skillLevel} onChange={e => setSkillLevel(e.target.value)}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>
              <button style={buttonStyle}>Add Skill</button>
            </form>
            {skills.map((skill, index) => (
              <p key={index}>
                <strong>{skill.name}</strong> — {skill.level}
                <button style={buttonStyle} onClick={() => removeItem(setSkills, skills, index)}>Delete</button>
              </p>
            ))}
          </section>

          <section id="qualifications" style={sectionStyle}>
            <h2>My Qualifications</h2>
            <form onSubmit={addQualification}>
              <input style={inputStyle} placeholder="Qualification Name" value={qualification.name} onChange={e => setQualification({ ...qualification, name: e.target.value })} required />
              <input style={inputStyle} placeholder="Institution" value={qualification.institution} onChange={e => setQualification({ ...qualification, institution: e.target.value })} />
              <input style={inputStyle} placeholder="Year Completed" value={qualification.year} onChange={e => setQualification({ ...qualification, year: e.target.value })} />
              <button style={buttonStyle}>Add Qualification</button>
            </form>
            {qualifications.map((item, index) => (
              <p key={index}>
                <strong>{item.name}</strong> — {item.institution} — {item.year}
                <button style={buttonStyle} onClick={() => removeItem(setQualifications, qualifications, index)}>Delete</button>
              </p>
            ))}
          </section>

          <section id="projects" style={sectionStyle}>
            <h2>My Projects</h2>
            <form onSubmit={addProject}>
              <input style={inputStyle} placeholder="Project Name" value={project.name} onChange={e => setProject({ ...project, name: e.target.value })} required />
              <textarea style={inputStyle} placeholder="Project Description" value={project.description} onChange={e => setProject({ ...project, description: e.target.value })} />
              <input style={inputStyle} placeholder="Project Link" value={project.link} onChange={e => setProject({ ...project, link: e.target.value })} />
              <button style={buttonStyle}>Add Project</button>
            </form>
            {projects.map((item, index) => (
              <div key={index}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">View Project</a>}
                <br />
                <button style={buttonStyle} onClick={() => removeItem(setProjects, projects, index)}>Delete</button>
              </div>
            ))}
          </section>

          <section id="github" style={sectionStyle}>
            <h2>GitHub Analysis</h2>
            <p>Connect your public GitHub profile to showcase your coding projects and repositories.</p>
            <form onSubmit={analyzeGithub}>
              <input style={inputStyle} placeholder="GitHub Username" value={githubUsername} onChange={e => setGithubUsername(e.target.value)} />
              <button style={buttonStyle} disabled={loadingGithub}>{loadingGithub ? "Loading..." : "Analyze GitHub"}</button>
            </form>
            {githubError && <p style={{ color: "red" }}>{githubError}</p>}
            {githubData && (
              <div>
                {githubData.avatar_url && <img src={githubData.avatar_url} alt="GitHub avatar" width="85" style={{ borderRadius: "50%" }} />}
                <h3>{githubData.name || githubData.login}</h3>
                <p>@{githubData.login}</p>
                <a href={githubData.html_url} target="_blank" rel="noreferrer">View GitHub Profile</a>
                <h3>Public Repositories: {githubData.public_repos}</h3>
                <h3>Programming Languages</h3>
                {Object.entries(languageCounts).map(([language, count]) => <p key={language}>{language}: {count} repositories</p>)}
                <h3>Repositories</h3>
                {githubRepos.map(repo => (
                  <div key={repo.id}>
                    <strong>{repo.name}</strong>
                    <p>{repo.description || "No description provided."}</p>
                    <p>Language: {repo.language || "Not specified"}</p>
                    <a href={repo.html_url} target="_blank" rel="noreferrer">Open Repository</a>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section id="assessment" style={sectionStyle}>
            <h2>Skills Assessment</h2>
            <p>Answer these questions to check your basic Python, HTML and JavaScript knowledge.</p>
            <form onSubmit={submitAssessment}>
              {questions.map((question, index) => (
                <div key={index} style={{ marginBottom: "20px" }}>
                  <h3>{question.category}: {question.question}</h3>
                  {question.options.map(option => (
                    <label key={option} style={{ display: "block", padding: "5px" }}>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === option}
                        onChange={() => setAnswers({ ...answers, [index]: option })}
                      />
                      {" "}{option}
                    </label>
                  ))}
                </div>
              ))}
              <button style={buttonStyle}>Submit Assessment</button>
            </form>
            {assessmentResult && (
              <div>
                <h3>Your Latest Result</h3>
                <h2>{assessmentResult.score}/{assessmentResult.total}</h2>
                <p>Percentage: {assessmentResult.percentage}%</p>
                <p>Quiz result level: {assessmentResult.level}</p>
                <p>Date: {assessmentResult.date}</p>
                <small>This short quiz is not proof of professional-level ability.</small>
              </div>
            )}
          </section>

          <section id="credentials" style={sectionStyle}>
            <h2>Credential Mapping</h2>
            <p>Record your qualifications and supporting documents for future recognition applications.</p>
            <form onSubmit={addCredential}>
              <input style={inputStyle} placeholder="Qualification Title" value={credential.name} onChange={e => setCredential({ ...credential, name: e.target.value })} required />
              <input style={inputStyle} placeholder="Awarding Country" value={credential.country} onChange={e => setCredential({ ...credential, country: e.target.value })} />
              <input style={inputStyle} placeholder="Institution" value={credential.institution} onChange={e => setCredential({ ...credential, institution: e.target.value })} />
              <label>Qualification Level
                <select style={inputStyle} value={credential.level} onChange={e => setCredential({ ...credential, level: e.target.value })}>
                  {["High School", "Certificate", "Diploma", "Bachelor's Degree", "Master's Degree", "Doctorate", "Other"].map(level => <option key={level}>{level}</option>)}
                </select>
              </label>
              <input style={inputStyle} placeholder="Year Completed" value={credential.year} onChange={e => setCredential({ ...credential, year: e.target.value })} />
              <h4>Supporting Documents</h4>
              {["Certificate", "Academic transcript", "National ID or passport", "Certified translation", "Other supporting evidence"].map(documentName => (
                <label key={documentName} style={{ display: "block" }}>
                  <input type="checkbox" checked={credential.documents.includes(documentName)} onChange={() => toggleDocument(documentName)} />
                  {" "}{documentName}
                </label>
              ))}
              <button style={buttonStyle}>Save Credential Record</button>
            </form>
            {credentials.map((item, index) => (
              <div key={item.id || index}>
                <h3>{item.name}</h3>
                <p>Country: {item.country}</p>
                <p>Institution: {item.institution}</p>
                <p>Level: {item.level}</p>
                <p>Year: {item.year}</p>
                <p>Documents: {(item.documents || []).join(", ")}</p>
                <p>Recognition status: Not officially verified</p>
                <button style={buttonStyle} onClick={() => removeItem(setCredentials, credentials, index)}>Delete</button>
              </div>
            ))}
            <p>These records are not officially verified or evaluated. Contact the relevant education authority for formal recognition.</p>
          </section>

          <section id="pathways" style={sectionStyle}>
            <h2>Bridging Pathways</h2>
            <p>Compare your current skills with common skills required for selected career pathways.</p>
            <label>Select Your Career Goal
              <select style={inputStyle} value={careerGoal} onChange={e => setCareerGoal(e.target.value)}>
                {Object.keys(pathways).map(goal => <option key={goal}>{goal}</option>)}
              </select>
            </label>
            <h3>{careerGoal}</h3>
            <p>Matching skills: {matchedSkills.length} of {selectedPathway.skills.length}</p>
            <h4>Skills You Already Have</h4>
            {matchedSkills.length ? matchedSkills.map(item => <p key={item}>✓ {item}</p>) : <p>No matching skills recorded yet.</p>}
            <h4>Skills to Develop</h4>
            {missingSkills.map(item => <p key={item}>• {item}</p>)}
            <h4>Recommended Next Steps</h4>
            {selectedPathway.recommendations.map(item => <p key={item}>• {item}</p>)}
            <p>These are general learning suggestions, not a guarantee of employment or professional qualification.</p>
          </section>

          <section id="recommendations" style={sectionStyle}>
            <h2>AI Career Recommendations</h2>
            <p>Explore career options based on your recorded skills, qualifications and projects.</p>
            <p><strong>How it works:</strong> This prototype compares your skills with common requirements for different careers and suggests areas to develop. It uses rules, not a live AI model.</p>
            {Object.entries(pathways).map(([career, details]) => {
              const matched = details.skills.filter(required =>
                skills.some(skill => skill.name.toLowerCase() === required.toLowerCase())
              );
              const missing = details.skills.filter(item => !matched.includes(item));
              const percentage = Math.round(matched.length / details.skills.length * 100);

              return (
                <div key={career} style={{ borderTop: "1px solid #ddd", padding: "15px 0" }}>
                  <h3>{career}</h3>
                  <h2>{percentage}% skill match</h2>
                  <p>Your profile matches {matched.length} of {details.skills.length} common skills for this career.</p>
                  <h4>Skills you already have</h4>
                  {matched.length ? matched.map(item => <p key={item}>✓ {item}</p>) : <p>No matching skills recorded yet.</p>}
                  <h4>Skills to develop</h4>
                  {missing.map(item => <p key={item}>• {item}</p>)}
                  <h4>Recommended learning activities</h4>
                  {details.recommendations.map(item => <p key={item}>• {item}</p>)}
                  <p>Qualifications recorded: {qualifications.length ? "Yes" : "Not yet added"}</p>
                  <p>Projects recorded: {projects.length ? "Yes" : "Not yet added"}</p>
                  <button style={buttonStyle} onClick={() => { setCareerGoal(career); setNotice(`${career} selected as your career goal.`); }}>
                    Choose this career
                  </button>
                </div>
              );
            })}
            <small>These are rule-based suggestions, not decisions made by a real AI model. They do not guarantee employment or professional qualification.</small>
          </section>

          <section id="passport" style={sectionStyle}>
            <h2>My Digital Passport</h2>
            <p>Create a shareable record of your profile, skills, qualifications, projects and evidence.</p>
            <button style={buttonStyle} onClick={generatePassport}>Generate Digital Passport</button>
            {passportLink && (
              <div>
                <p>Your shareable passport link:</p>
                <textarea style={inputStyle} rows="4" readOnly value={passportLink} />
                <button style={buttonStyle} onClick={() => navigator.clipboard.writeText(passportLink).then(() => setNotice("Passport link copied."))}>Copy Passport Link</button>
              </div>
            )}
            <h3>Passport Summary</h3>
            <p><strong>Name:</strong> {profile.fullName}</p>
            <p><strong>Professional Headline:</strong> {profile.headline}</p>
            <p><strong>Country:</strong> {profile.country}</p>
            <p><strong>Location:</strong> {profile.location}</p>
            <p><strong>Skills:</strong> {skills.length}</p>
            <p><strong>Qualifications:</strong> {qualifications.length}</p>
            <p><strong>Projects:</strong> {projects.length}</p>
            <p><strong>Career Goal:</strong> {careerGoal}</p>
            <p><strong>Assessment:</strong> {assessmentResult ? `${assessmentResult.percentage}%` : "Not taken"}</p>

            <h3>Skills Evidence</h3>
            {skills.map((item, index) => <p key={index}>{item.name} — {item.level}</p>)}

            <h3>Qualifications</h3>
            {qualifications.map((item, index) => <p key={index}>{item.name} — {item.institution} — {item.year}</p>)}

            <h3>Projects and Evidence</h3>
            {projects.map((item, index) => (
              <div key={index}>
                <strong>{item.name}</strong>
                <p>{item.description}</p>
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">View Project Evidence</a>}
              </div>
            ))}

            <h3>Credential Mapping</h3>
            {credentials.map((item, index) => (
              <p key={index}>{item.name} — {item.institution} — {item.year} (Not officially verified)</p>
            ))}
            <h3>Career Pathway</h3>
            <p>{careerGoal}: {matchedSkills.length} of {selectedPathway.skills.length} common skills matched.</p>
            <p>Anyone with your shared link may be able to view the information included in it. Share it carefully. Your records are self-reported and are not independently verified.</p>
          </section>

          <section id="settings" style={sectionStyle}>
            <h2>Settings</h2>
            <p>Your profile and records are saved in this browser using localStorage.</p>
            <p>For privacy, avoid entering passwords, confidential documents or sensitive identification details.</p>
          </section>

          <footer style={{ textAlign: "center", padding: "20px" }}>
            Powered by Netlify
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
