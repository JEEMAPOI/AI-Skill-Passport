 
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
    institution: "Secondary School",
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

const initialCredentialMappings = [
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

const questions = [
  {
    question: "Which keyword defines a function in Python?",
    options: ["function", "def", "fun", "create"],
    answer: "def"
  },
  {
    question: "Which Python data type stores multiple values in order?",
    options: ["int", "bool", "list", "float"],
    answer: "list"
  },
  {
    question: "Which HTML tag creates a paragraph?",
    options: ["<h1>", "<p>", "<div>", "<br>"],
    answer: "<p>"
  },
  {
    question: "Which HTML attribute provides a link destination?",
    options: ["src", "href", "alt", "class"],
    answer: "href"
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    options: ["let", "print", "echo", "define"],
    answer: "let"
  },
  {
    question: "Which method displays a message in the console?",
    options: ["show()", "console.log()", "display()", "message()"],
    answer: "console.log()"
  }
];

const careerPaths = {
  "Data Analyst": {
    skills: ["Python", "Excel", "SQL", "Power BI", "Statistics"],
    steps: [
      "Learn spreadsheet skills using Microsoft Excel.",
      "Practise SQL queries and database management.",
      "Learn data visualisation using Power BI.",
      "Build data analysis projects and publish them on GitHub."
    ]
  },
  "Software Developer": {
    skills: ["Python", "JavaScript", "Git", "Problem Solving"],
    steps: [
      "Practise Python programming.",
      "Learn JavaScript and software development fundamentals.",
      "Use Git and GitHub to manage projects.",
      "Build and publish practical software projects."
    ]
  },
  "Web Developer": {
    skills: ["HTML", "CSS", "JavaScript", "Git"],
    steps: [
      "Practise HTML page structure.",
      "Learn CSS styling and responsive design.",
      "Learn JavaScript for interactive websites.",
      "Build and publish websites."
    ]
  }
};

function useSavedData(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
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
  const [profile, setProfile] = useSavedData(
    "candidateProfile",
    initialProfile
  );

  const [skills, setSkills] = useSavedData(
    "candidateSkills",
    initialSkills
  );

  const [qualifications, setQualifications] = useSavedData(
    "candidateQualifications",
    initialQualifications
  );

  const [projects, setProjects] = useSavedData(
    "candidateProjects",
    initialProjects
  );

  const [assessmentResult, setAssessmentResult] = useSavedData(
    "assessmentResult",
    null
  );

  const [credentialMappings, setCredentialMappings] = useSavedData(
    "candidateCredentialMappings",
    initialCredentialMappings
  );

  const [careerGoal, setCareerGoal] = useSavedData(
    "candidateCareerGoal",
    "Data Analyst"
  );

  const [githubData, setGithubData] = useSavedData(
    "candidateGithubAnalysis",
    null
  );

  const [activePage, setActivePage] = useState("overview");
  const [notice, setNotice] = useState("");
  const [githubUsername, setGithubUsername] = useState("JEEMAPOI");
  const [newSkill, setNewSkill] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState("Beginner");
  const [answers, setAnswers] = useState({});
  const [shareLink, setShareLink] = useState("");

  const [qualificationForm, setQualificationForm] = useState({
    name: "",
    institution: "",
    year: ""
  });

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    link: ""
  });

  const [credentialForm, setCredentialForm] = useState({
    name: "",
    country: "Kenya",
    institution: "",
    level: "High School",
    year: "",
    documents: []
  });

  // Restore records from an older shared passport link.
  useEffect(() => {
    const hash = window.location.hash;

    if (!hash.startsWith("#passport=")) return;

    try {
      const data = JSON.parse(
        decodeURIComponent(hash.slice("#passport=".length))
      );

      if (data.profile) setProfile(data.profile);
      if (Array.isArray(data.skills)) setSkills(data.skills);
      if (Array.isArray(data.qualifications))
        setQualifications(data.qualifications);
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (data.assessmentResult)
        setAssessmentResult(data.assessmentResult);
      if (Array.isArray(data.credentialMappings))
        setCredentialMappings(data.credentialMappings);
      if (data.careerGoal) setCareerGoal(data.careerGoal);
      if (data.github) setGithubData(data.github);

      window.history.replaceState(
        {},
        "",
        window.location.pathname
      );

      setNotice("Passport records restored successfully.");
    } catch {
      setNotice("Could not restore the shared passport.");
    }
  }, []);

  const changeProfile = (field, value) => {
    setProfile((old) => ({ ...old, [field]: value }));
  };

  const addSkill = () => {
    if (!newSkill.trim()) return;

    setSkills((old) => [
      ...old,
      { name: newSkill.trim(), level: newSkillLevel }
    ]);

    setNewSkill("");
  };

  const analyzeGithub = async () => {
    if (!githubUsername.trim()) {
      setNotice("Enter your GitHub username.");
      return;
    }

    try {
      setNotice("Analyzing GitHub profile...");

      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(githubUsername.trim())}`
      );

      if (!response.ok) {
        throw new Error("GitHub profile not found.");
      }

      const user = await response.json();

      const repoResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(githubUsername.trim())}/repos?per_page=100&sort=updated`
      );

      if (!repoResponse.ok) {
        throw new Error("Could not load repositories.");
      }

      const repositories = await repoResponse.json();

      const languageCounts = {};

      repositories.forEach((repo) => {
        if (repo.language) {
          languageCounts[repo.language] =
            (languageCounts[repo.language] || 0) + 1;
        }
      });

      const result = {
        login: user.login,
        avatar: user.avatar_url,
        profileUrl: user.html_url,
        publicRepos: user.public_repos,
        languages: languageCounts,
        repositories: repositories.map((repo) => ({
          name: repo.name,
          description: repo.description || "No description provided.",
          language: repo.language || "Not specified",
          url: repo.html_url
        }))
      };

      setGithubData(result);
      setNotice("GitHub analysis completed successfully.");
    } catch (error) {
      setNotice(error.message);
    }
  };

  const submitAssessment = () => {
    const score = questions.reduce(
      (total, question, index) =>
        total + (answers[index] === question.answer ? 1 : 0),
      0
    );

    const result = {
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      level:
        score >= 5 ? "Advanced" :
        score >= 3 ? "Intermediate" : "Beginner",
      date: new Date().toLocaleDateString()
    };

    setAssessmentResult(result);
    setNotice("Assessment submitted successfully.");
  };

  const createPassportData = () => ({
    profile,
    skills,
    qualifications,
    projects,
    assessmentResult,
    credentialMappings,
    careerGoal,
    github: githubData,
    createdAt: new Date().toLocaleDateString()
  });

  const generatePassport = () => {
    const data = createPassportData();
    const encoded = encodeURIComponent(JSON.stringify(data));

    const publicBase = window.location.origin.includes("localhost")
      ? "https://astounding-alfajores-5be466.netlify.app"
      : window.location.origin;

    const url = `${publicBase}/#passport=${encoded}`;

    setShareLink(url);
    setNotice("Your shareable Digital Passport has been generated.");
  };

  const copyPassportLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setNotice("Passport link copied successfully.");
    } catch {
      setNotice("Please select and copy the passport link manually.");
    }
  };

  const addQualification = () => {
    if (!qualificationForm.name.trim()) return;

    setQualifications((old) => [...old, qualificationForm]);

    setQualificationForm({
      name: "",
      institution: "",
      year: ""
    });
  };

  const addProject = () => {
    if (!projectForm.name.trim()) return;

    setProjects((old) => [...old, projectForm]);

    setProjectForm({
      name: "",
      description: "",
      link: ""
    });
  };

  const addCredential = () => {
    if (!credentialForm.name.trim()) return;

    setCredentialMappings((old) => [
      ...old,
      { ...credentialForm, id: Date.now() }
    ]);

    setCredentialForm({
      name: "",
      country: "Kenya",
      institution: "",
      level: "High School",
      year: "",
      documents: []
    });
  };

  const selectedPath = careerPaths[careerGoal];
  const matchedSkills = selectedPath
    ? selectedPath.skills.filter((required) =>
        skills.some(
          (skill) =>
            skill.name.toLowerCase() === required.toLowerCase()
        )
      )
    : [];

  const percentage = selectedPath
    ? Math.round((matchedSkills.length / selectedPath.skills.length) * 100)
    : 0;

  const menu = [
    ["overview", "Overview"],
    ["profile", "My Profile"],
    ["qualifications", "My Qualifications"],
    ["skills", "My Skills"],
    ["projects", "My Projects"],
    ["github", "GitHub Analysis"],
    ["assessment", "Skills Assessment"],
    ["credentials", "Credential Mapping"],
    ["pathways", "Bridging Pathways"],
    ["recommendations", "AI Career Recommendations"],
    ["passport", "My Digital Passport"],
    ["settings", "Settings"]
  ];

  const goTo = (page) => {
    setActivePage(page);
    window.history.replaceState({}, "", `#${page}`);
    window.scrollTo(0, 0);
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    border: 0,
    padding: "10px 16px",
    borderRadius: 7,
    cursor: "pointer",
    margin: "5px"
  };

  const inputStyle = {
    width: "100%",
    maxWidth: 500,
    padding: 10,
    margin: "6px 0 14px",
    border: "1px solid #cbd5e1",
    borderRadius: 6,
    display: "block"
  };

  const cardStyle = {
    background: "white",
    padding: 20,
    margin: "12px 0",
    borderRadius: 10,
    border: "1px solid #e2e8f0"
  };

  const renderProfile = () => (
    <section>
      <h2>My Professional Profile</h2>

      {[
        ["fullName", "Full Name"],
        ["country", "Country"],
        ["location", "Location"],
        ["headline", "Professional Headline"],
        ["experience", "Years of Experience"]
      ].map(([field, label]) => (
        <label key={field}>
          {label}
          <input
            style={inputStyle}
            value={profile[field] || ""}
            onChange={(e) => changeProfile(field, e.target.value)}
          />
        </label>
      ))}

      <label>
        Biography
        <textarea
          style={inputStyle}
          rows="5"
          value={profile.bio || ""}
          onChange={(e) => changeProfile("bio", e.target.value)}
        />
      </label>

      <button style={buttonStyle} onClick={() => setNotice("Profile saved.")}>
        Save Profile
      </button>
    </section>
  );

  const renderSkills = () => (
    <section>
      <h2>My Skills</h2>

      <input
        style={inputStyle}
        placeholder="Skill Name"
        value={newSkill}
        onChange={(e) => setNewSkill(e.target.value)}
      />

      <select
        style={inputStyle}
        value={newSkillLevel}
        onChange={(e) => setNewSkillLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <button style={buttonStyle} onClick={addSkill}>
        Add Skill
      </button>

      {skills.map((skill, index) => (
        <div style={cardStyle} key={`${skill.name}-${index}`}>
          <strong>{skill.name}</strong> — {skill.level}
          <button
            style={buttonStyle}
            onClick={() =>
              setSkills((old) => old.filter((_, i) => i !== index))
            }
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );

  const renderQualifications = () => (
    <section>
      <h2>My Qualifications</h2>

      <input
        style={inputStyle}
        placeholder="Qualification Name"
        value={qualificationForm.name}
        onChange={(e) =>
          setQualificationForm({
            ...qualificationForm,
            name: e.target.value
          })
        }
      />

      <input
        style={inputStyle}
        placeholder="Institution"
        value={qualificationForm.institution}
        onChange={(e) =>
          setQualificationForm({
            ...qualificationForm,
            institution: e.target.value
          })
        }
      />

      <input
        style={inputStyle}
        placeholder="Year"
        value={qualificationForm.year}
        onChange={(e) =>
          setQualificationForm({
            ...qualificationForm,
            year: e.target.value
          })
        }
      />

      <button style={buttonStyle} onClick={addQualification}>
        Add Qualification
      </button>

      {qualifications.map((item, index) => (
        <div style={cardStyle} key={index}>
          <strong>{item.name}</strong> — {item.institution} — {item.year}
          <button
            style={buttonStyle}
            onClick={() =>
              setQualifications((old) =>
                old.filter((_, i) => i !== index)
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );

  const renderProjects = () => (
    <section>
      <h2>My Projects</h2>

      <input
        style={inputStyle}
        placeholder="Project Name"
        value={projectForm.name}
        onChange={(e) =>
          setProjectForm({ ...projectForm, name: e.target.value })
        }
      />

      <textarea
        style={inputStyle}
        placeholder="Project Description"
        value={projectForm.description}
        onChange={(e) =>
          setProjectForm({ ...projectForm, description: e.target.value })
        }
      />

      <input
        style={inputStyle}
        placeholder="Project URL"
        value={projectForm.link}
        onChange={(e) =>
          setProjectForm({ ...projectForm, link: e.target.value })
        }
      />

      <button style={buttonStyle} onClick={addProject}>
        Add Project
      </button>

      {projects.map((project, index) => (
        <div style={cardStyle} key={index}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          )}
          <button
            style={buttonStyle}
            onClick={() =>
              setProjects((old) => old.filter((_, i) => i !== index))
            }
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );

  const renderGithub = () => (
    <section>
      <h2>GitHub Analysis</h2>
      <p>Connect your public GitHub profile to showcase your coding projects and repositories.</p>

      <input
        style={inputStyle}
        value={githubUsername}
        onChange={(e) => setGithubUsername(e.target.value)}
        placeholder="GitHub username"
      />

      <button style={buttonStyle} onClick={analyzeGithub}>
        Analyze GitHub
      </button>

      {githubData && (
        <div style={cardStyle}>
          {githubData.avatar && (
            <img
              src={githubData.avatar}
              alt="GitHub avatar"
              width="75"
              style={{ borderRadius: "50%" }}
            />
          )}
          <h3>{githubData.login}</h3>
          <a href={githubData.profileUrl} target="_blank" rel="noreferrer">
            View GitHub Profile
          </a>

          <h3>Public Repositories: {githubData.publicRepos}</h3>

          <h3>Programming Languages</h3>
          {Object.entries(githubData.languages || {}).map(([language, count]) => (
            <p key={language}>{language}: {count} repositories</p>
          ))}

          <h3>Repositories</h3>
          {(githubData.repositories || []).map((repo) => (
            <div key={repo.url} style={{ borderTop: "1px solid #ddd", padding: 10 }}>
              <strong>{repo.name}</strong>
              <p>{repo.description}</p>
              <p>Language: {repo.language}</p>
              <a href={repo.url} target="_blank" rel="noreferrer">
                Open Repository
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  const renderAssessment = () => (
    <section>
      <h2>Skills Assessment</h2>
      <p>Answer these questions to check your basic Python, HTML and JavaScript knowledge.</p>

      {questions.map((question, index) => (
        <div style={cardStyle} key={index}>
          <h3>{index + 1}. {question.question}</h3>
          {question.options.map((option) => (
            <label key={option} style={{ display: "block", margin: 8 }}>
              <input
                type="radio"
                name={`question-${index}`}
                checked={answers[index] === option}
                onChange={() =>
                  setAnswers((old) => ({ ...old, [index]: option }))
                }
              />
              {" "}{option}
            </label>
          ))}
        </div>
      ))}

      <button style={buttonStyle} onClick={submitAssessment}>
        Submit Assessment
      </button>

      {assessmentResult && (
        <div style={cardStyle}>
          <h3>Your Latest Result</h3>
          <h2>{assessmentResult.score}/{assessmentResult.total}</h2>
          <p>Percentage: {assessmentResult.percentage}%</p>
          <p>Quiz result level: {assessmentResult.level}</p>
          <p>Date: {assessmentResult.date}</p>
          <small>This short quiz is not proof of professional-level ability.</small>
        </div>
      )}
    </section>
  );

  const renderCredentials = () => (
    <section>
      <h2>Credential Mapping</h2>
      <p>Record your qualifications and supporting documents for future recognition applications.</p>

      <input
        style={inputStyle}
        placeholder="Qualification"
        value={credentialForm.name}
        onChange={(e) =>
          setCredentialForm({ ...credentialForm, name: e.target.value })
        }
      />

      <input
        style={inputStyle}
        placeholder="Country"
        value={credentialForm.country}
        onChange={(e) =>
          setCredentialForm({ ...credentialForm, country: e.target.value })
        }
      />

      <input
        style={inputStyle}
        placeholder="Institution"
        value={credentialForm.institution}
        onChange={(e) =>
          setCredentialForm({ ...credentialForm, institution: e.target.value })
        }
      />

      <select
        style={inputStyle}
        value={credentialForm.level}
        onChange={(e) =>
          setCredentialForm({ ...credentialForm, level: e.target.value })
        }
      >
        {["High School", "Certificate", "Diploma", "Bachelor's Degree", "Master's Degree", "Doctorate", "Other"].map((level) => (
          <option key={level}>{level}</option>
        ))}
      </select>

      <input
        style={inputStyle}
        placeholder="Year"
        value={credentialForm.year}
        onChange={(e) =>
          setCredentialForm({ ...credentialForm, year: e.target.value })
        }
      />

      <p>Supporting Documents</p>
      {["Certificate", "Academic transcript", "Certified translation", "Other supporting evidence"].map((doc) => (
        <label key={doc} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={credentialForm.documents.includes(doc)}
            onChange={(e) =>
              setCredentialForm((old) => ({
                ...old,
                documents: e.target.checked
                  ? [...old.documents, doc]
                  : old.documents.filter((item) => item !== doc)
              }))
            }
          />
          {" "}{doc}
        </label>
      ))}

      <button style={buttonStyle} onClick={addCredential}>
        Save Credential Record
      </button>

      {credentialMappings.map((item) => (
        <div style={cardStyle} key={item.id}>
          <h3>{item.name}</h3>
          <p>Country: {item.country}</p>
          <p>Institution: {item.institution}</p>
          <p>Level: {item.level}</p>
          <p>Year: {item.year}</p>
          <p>Documents: {(item.documents || []).join(", ")}</p>
          <p>Recognition status: Not officially verified</p>
          <button
            style={buttonStyle}
            onClick={() =>
              setCredentialMappings((old) =>
                old.filter((entry) => entry.id !== item.id)
              )
            }
          >
            Delete
          </button>
        </div>
      ))}

      <p>These records are not officially verified or evaluated. Contact the relevant education authority for formal recognition.</p>
    </section>
  );

  const renderPathways = () => (
    <section>
      <h2>Bridging Pathways</h2>
      <p>Compare your current skills with common skills required for selected career pathways.</p>

      <select
        style={inputStyle}
        value={careerGoal}
        onChange={(e) => setCareerGoal(e.target.value)}
      >
        {Object.keys(careerPaths).map((career) => (
          <option key={career}>{career}</option>
        ))}
      </select>

      <h3>{careerGoal}</h3>
      <h3>Matching skills: {matchedSkills.length} of {selectedPath.skills.length}</h3>

      <h4>Skills You Already Have</h4>
      {matchedSkills.length
        ? matchedSkills.map((skill) => <p key={skill}>✓ {skill}</p>)
        : <p>No matching skills recorded yet.</p>}

      <h4>Skills to Develop</h4>
      {selectedPath.skills
        .filter((skill) => !matchedSkills.includes(skill))
        .map((skill) => <p key={skill}>• {skill}</p>)}

      <h4>Recommended Next Steps</h4>
      {selectedPath.steps.map((step) => <p key={step}>• {step}</p>)}

      <p>These are general learning suggestions, not a guarantee of employment or professional qualification.</p>
    </section>
  );

  const renderRecommendations = () => (
    <section>
      <h2>AI Career Recommendations</h2>
      <p>Explore career options based on your recorded skills, qualifications and projects.</p>
      <p><strong>How it works:</strong> This prototype compares your skills with common requirements for different careers and suggests areas to develop. It uses rules, not a live AI model.</p>

      {Object.entries(careerPaths).map(([career, path]) => {
        const matches = path.skills.filter((required) =>
          skills.some((skill) =>
            skill.name.toLowerCase() === required.toLowerCase()
          )
        );
        const match = Math.round((matches.length / path.skills.length) * 100);

        return (
          <div style={cardStyle} key={career}>
            <h3>{career}</h3>
            <h2>{match}% skill match</h2>
            <p>Your profile matches {matches.length} of {path.skills.length} common skills for this career.</p>
            <h4>Skills you already have</h4>
            {matches.map((skill) => <p key={skill}>✓ {skill}</p>)}
            <h4>Skills to develop</h4>
            {path.skills.filter((skill) => !matches.includes(skill)).map((skill) => <p key={skill}>• {skill}</p>)}
            <h4>Recommended learning activities</h4>
            {path.steps.map((step) => <p key={step}>• {step}</p>)}
            <p>Qualifications recorded: {qualifications.length ? "Yes" : "No"}</p>
            <p>Projects recorded: {projects.length ? "Yes" : "No"}</p>
            <button style={buttonStyle} onClick={() => setCareerGoal(career)}>
              Choose this career
            </button>
          </div>
        );
      })}

      <p>These are rule-based suggestions, not decisions made by a real AI model. They do not guarantee employment or professional qualification.</p>
    </section>
  );

  const renderPassport = () => (
    <section>
      <h2>My Digital Passport</h2>
      <p>Create a shareable record of your profile, skills, qualifications, projects and evidence.</p>

      <button style={buttonStyle} onClick={generatePassport}>
        Generate Digital Passport
      </button>

      {shareLink && (
        <div style={cardStyle}>
          <h3>Your shareable passport link</h3>
          <textarea
            style={inputStyle}
            rows="4"
            readOnly
            value={shareLink}
          />
          <button style={buttonStyle} onClick={copyPassportLink}>
            Copy Passport Link
          </button>
          <button
            style={buttonStyle}
            onClick={() => window.open(shareLink, "_blank")}
          >
            Open Shared Passport
          </button>
        </div>
      )}

      <div style={cardStyle}>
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
      </div>

      <div style={cardStyle}>
        <h3>Skills Evidence</h3>
        {skills.map((skill, index) => (
          <p key={index}>{skill.name} — {skill.level}</p>
        ))}
      </div>

      <div style={cardStyle}>
        <h3>Qualifications</h3>
        {qualifications.map((item, index) => (
          <p key={index}>{item.name} — {item.institution} — {item.year}</p>
        ))}
      </div>

      <div style={cardStyle}>
        <h3>Projects and Evidence</h3>
        {projects.map((project, index) => (
          <div key={index}>
            <strong>{project.name}</strong>
            <p>{project.description}</p>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project Evidence
              </a>
            )}
          </div>
        ))}
      </div>

      <div style={cardStyle}>
        <h3>GitHub Evidence</h3>
        {githubData ? (
          <>
            <p>GitHub username: {githubData.login}</p>
            <p>Public repositories: {githubData.publicRepos}</p>
            <a href={githubData.profileUrl} target="_blank" rel="noreferrer">
              View GitHub Profile
            </a>
            <h4>Programming Languages</h4>
            {Object.entries(githubData.languages || {}).map(([language, count]) => (
              <p key={language}>{language}: {count} repositories</p>
            ))}
            <h4>Repository Evidence</h4>
            {(githubData.repositories || []).slice(0, 10).map((repo) => (
              <p key={repo.url}>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a> — {repo.language}
              </p>
            ))}
          </>
        ) : (
          <p>Run GitHub Analysis to add your repository evidence.</p>
        )}
      </div>

      <div style={cardStyle}>
        <h3>Credential Mapping</h3>
        {credentialMappings.map((item) => (
          <p key={item.id}>
            {item.name} — {item.institution} — {item.year} (Not officially verified)
          </p>
        ))}
      </div>

      <div style={cardStyle}>
        <h3>Career Pathway</h3>
        <p>{careerGoal}: {matchedSkills.length} of {selectedPath.skills.length} common skills matched.</p>
      </div>

      <p>Anyone with your shared link may be able to view the information included in it. Share it carefully. Your records are self-reported and are not independently verified.</p>
    </section>
  );

  const renderOverview = () => (
    <section>
      <h1>Welcome to AI Skill Passport</h1>
      <p>Build your professional identity, showcase your skills and connect your experience to new opportunities.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12 }}>
        {[
          ["Skills", skills.length],
          ["Qualifications", qualifications.length],
          ["Projects", projects.length],
          ["Assessment", assessmentResult ? `${assessmentResult.percentage}%` : "Not taken"]
        ].map(([label, value]) => (
          <div style={cardStyle} key={label}>
            <strong>{label}</strong>
            <h2>{value}</h2>
          </div>
        ))}
      </div>

      <h2>My Professional Profile</h2>
      <p>{profile.fullName}</p>
      <p>{profile.headline}</p>
      <p>{profile.country} — {profile.location}</p>
    </section>
  );

  const pages = {
    overview: renderOverview,
    profile: renderProfile,
    skills: renderSkills,
    qualifications: renderQualifications,
    projects: renderProjects,
    github: renderGithub,
    assessment: renderAssessment,
    credentials: renderCredentials,
    pathways: renderPathways,
    recommendations: renderRecommendations,
    passport: renderPassport,
    settings: () => (
      <section>
        <h2>Settings</h2>
        <p>Your profile and records are saved in this browser using localStorage.</p>
        <p>For privacy, avoid entering passwords, confidential documents or sensitive identification details.</p>
      </section>
    )
  };

  // Shared passport view.
  const sharedHash = window.location.hash;
  const isSharedPassport = sharedHash.startsWith("#passport=");

  if (isSharedPassport) {
    try {
      const data = JSON.parse(
        decodeURIComponent(sharedHash.slice("#passport=".length))
      );

      return (
        <main style={{ maxWidth: 900, margin: "30px auto", padding: 20 }}>
          <h1>AI Skill Passport</h1>
          <p>Your skills deserve an opportunity.</p>
          <h2>{data.profile?.fullName}</h2>
          <p>{data.profile?.headline}</p>
          <p>{data.profile?.country} — {data.profile?.location}</p>
          <h3>Skills</h3>
          {(data.skills || []).map((skill, i) => (
            <p key={i}>{skill.name} — {skill.level}</p>
          ))}
          <h3>Qualifications</h3>
          {(data.qualifications || []).map((item, i) => (
            <p key={i}>{item.name} — {item.institution} — {item.year}</p>
          ))}
          <h3>Projects</h3>
          {(data.projects || []).map((item, i) => (
            <div key={i}>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
              {item.link && <a href={item.link}>View project</a>}
            </div>
          ))}
          <h3>Assessment</h3>
          <p>{data.assessmentResult?.percentage ?? "Not taken"}%</p>
          <h3>GitHub Evidence</h3>
          {data.github ? (
            <>
              <p>{data.github.login} — {data.github.publicRepos} public repositories</p>
              <a href={data.github.profileUrl || `https://github.com/${data.github.login}`}>
                View GitHub Profile
              </a>
              {(data.github.repositories || []).map((repo, i) => (
                <p key={i}>
                  <a href={repo.url}>{repo.name}</a> — {repo.language}
                </p>
              ))}
            </>
          ) : (
            <p>No GitHub evidence provided.</p>
          )}
          <h3>Career Goal</h3>
          <p>{data.careerGoal}</p>
          <p>Records are self-reported and are not independently verified.</p>
          <button style={buttonStyle} onClick={() => window.location.href = window.location.pathname}>
            Return to AI Skill Passport
          </button>
        </main>
      );
    } catch {
      // Continue to the application if the shared data is invalid.
    }
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9", color: "#172033", fontFamily: "Arial, sans-serif" }}>
      <aside style={{ width: 245, background: "#10233f", color: "white", padding: 18, flexShrink: 0 }}>
        <h2>AI Skill Passport</h2>
        <p>Your skills deserve an opportunity.</p>
        <hr />
        <h3>My Passport</h3>
        {menu.map(([page, label]) => (
          <button
            key={page}
            onClick={() => goTo(page)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: 10,
              margin: "4px 0",
              border: 0,
              borderRadius: 6,
              cursor: "pointer",
              background: activePage === page ? "#2563eb" : "transparent",
              color: "white"
            }}
          >
            {label}
          </button>
        ))}
      </aside>

      <main style={{ flex: 1, minWidth: 0, padding: 28 }}>
        {notice && (
          <div style={{ ...cardStyle, background: "#ecfdf5" }}>
            {notice}
            <button style={buttonStyle} onClick={() => setNotice("")}>Close</button>
          </div>
        )}

        {pages[activePage]()}
        <footer style={{ marginTop: 50, color: "#64748b" }}>
          Powered by Netlify
        </footer>
      </main>
    </div>
  );
}

export default App;
