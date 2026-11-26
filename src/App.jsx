 
import { useState, useEffect } from 'react'
import './App.css'

const assessmentQuestions = [
  {
    id: 1,
    skill: 'Python',
    question: 'Which keyword is used to define a function in Python?',
    options: ['function', 'def', 'create', 'return'],
    answer: 'def'
  },
  {
    id: 2,
    skill: 'Python',
    question: 'Which data type stores True or False?',
    options: ['String', 'Integer', 'Boolean', 'List'],
    answer: 'Boolean'
  },
  {
    id: 3,
    skill: 'HTML',
    question: 'Which HTML tag creates a paragraph?',
    options: ['<h1>', '<p>', '<div>', '<img>'],
    answer: '<p>'
  },
  {
    id: 4,
    skill: 'HTML',
    question: 'Which attribute specifies an image location?',
    options: ['href', 'src', 'class', 'alt'],
    answer: 'src'
  },
  {
    id: 5,
    skill: 'JavaScript',
    question: 'Which keyword declares a variable that can be reassigned?',
    options: ['const', 'let', 'static', 'fixed'],
    answer: 'let'
  },
  {
    id: 6,
    skill: 'JavaScript',
    question: 'Which symbol is used for strict equality?',
    options: ['=', '==', '===', '!='],
    answer: '==='
  }
]

const defaultProfile = {
  fullName: 'Abdirahman Yahye Iman',
  country: 'Kenya',
  location: 'Garissa',
  headline: 'Aspiring Software Developer',
  experience: '',
  bio: ''
}

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))
  } catch {
    return fallback
  }
}

function App() {
  // Professional Profile
  const [profile, setProfile] = useState(defaultProfile)
  const [saved, setSaved] = useState(false)

  // Skills
  const [skills, setSkills] = useState([])
  const [skillName, setSkillName] = useState('')
  const [skillLevel, setSkillLevel] = useState('Beginner')

  // Qualifications
  const [qualifications, setQualifications] = useState([])
  const [qualificationName, setQualificationName] = useState('')
  const [institution, setInstitution] = useState('')
  const [yearCompleted, setYearCompleted] = useState('')

  // Projects
  const [projects, setProjects] = useState([])
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [projectLink, setProjectLink] = useState('')

  // GitHub
  const [githubUsername, setGithubUsername] = useState('JEEMAPOI')
  const [githubData, setGithubData] = useState(null)
  const [githubLoading, setGithubLoading] = useState(false)
  const [githubError, setGithubError] = useState('')

  // Assessment
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [assessmentResult, setAssessmentResult] = useState(null)

  // Digital Passport
  const [passportLink, setPassportLink] = useState('')
  const [sharedPassport] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.hash.slice(1))
      const data = params.get('passport')
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  })

  // Load and correct saved information
  useEffect(() => {
    const savedProfile = loadData('candidateProfile', {})
    const correctedProfile = {
      ...defaultProfile,
      ...savedProfile,
      country: 'Kenya',
      location: 'Garissa',
      fullName: 'Abdirahman Yahye Iman',
      headline: 'Aspiring Software Developer'
    }

    setProfile(correctedProfile)
    localStorage.setItem('candidateProfile', JSON.stringify(correctedProfile))

    const savedSkills = loadData('candidateSkills', [])
    const correctedSkills = savedSkills.map(skill => ({
      ...skill,
      name:
        skill.name.toLowerCase() === 'python' ? 'Python' :
        skill.name.toLowerCase() === 'html' ? 'HTML' :
        skill.name
    }))

    setSkills(correctedSkills)
    localStorage.setItem('candidateSkills', JSON.stringify(correctedSkills))

    const savedQualifications = loadData('candidateQualifications', [])
    const correctedQualifications = savedQualifications.map(item => ({
      ...item,
      name: item.name.toLowerCase().includes('hight school')
        ? 'High School Certificate'
        : item.name
    }))

    setQualifications(correctedQualifications)
    localStorage.setItem(
      'candidateQualifications',
      JSON.stringify(correctedQualifications)
    )

    const savedProjects = loadData('candidateProjects', [])
    const correctedProjects = savedProjects.map(project => ({
      ...project,
      link: project.link?.replace(/\.git$/, '') || ''
    }))

    setProjects(correctedProjects)
    localStorage.setItem('candidateProjects', JSON.stringify(correctedProjects))

    setAssessmentResult(loadData('assessmentResult', null))
  }, [])

  // Save profile
  function handleSubmit(event) {
    event.preventDefault()
    localStorage.setItem('candidateProfile', JSON.stringify(profile))
    setSaved(true)
    alert('Your profile has been saved!')
  }

  function handleProfileChange(event) {
    const { name, value } = event.target
    setProfile(previous => ({ ...previous, [name]: value }))
    setSaved(false)
  }

  // Add skill
  function addSkill(event) {
    event.preventDefault()

    if (!skillName.trim()) {
      alert('Please enter a skill name.')
      return
    }

    const updated = [
      ...skills,
      { name: skillName.trim(), level: skillLevel }
    ]

    setSkills(updated)
    localStorage.setItem('candidateSkills', JSON.stringify(updated))
    setSkillName('')
    setSkillLevel('Beginner')
  }

  function editSkill(index) {
    const skill = skills[index]
    const name = prompt('Enter the skill name:', skill.name)
    if (name === null || !name.trim()) return

    const level = prompt(
      'Enter the level: Beginner, Intermediate or Advanced',
      skill.level
    )
    if (level === null) return

    const validLevel = ['Beginner', 'Intermediate', 'Advanced']
    if (!validLevel.includes(level)) {
      alert('Please enter Beginner, Intermediate or Advanced.')
      return
    }

    const updated = skills.map((item, i) =>
      i === index ? { name: name.trim(), level } : item
    )

    setSkills(updated)
    localStorage.setItem('candidateSkills', JSON.stringify(updated))
  }

  function deleteSkill(index) {
    if (!window.confirm('Delete this skill?')) return
    const updated = skills.filter((_, i) => i !== index)
    setSkills(updated)
    localStorage.setItem('candidateSkills', JSON.stringify(updated))
  }

  // Add qualification
  function addQualification(event) {
    event.preventDefault()

    if (!qualificationName.trim()) {
      alert('Please enter a qualification name.')
      return
    }

    const updated = [
      ...qualifications,
      {
        name: qualificationName.trim(),
        institution: institution.trim(),
        year: yearCompleted
      }
    ]

    setQualifications(updated)
    localStorage.setItem('candidateQualifications', JSON.stringify(updated))
    setQualificationName('')
    setInstitution('')
    setYearCompleted('')
  }

  function editQualification(index) {
    const item = qualifications[index]
    const name = prompt('Qualification name:', item.name)
    if (name === null || !name.trim()) return

    const school = prompt('Institution:', item.institution)
    if (school === null) return

    const year = prompt('Year completed:', item.year)
    if (year === null) return

    const updated = qualifications.map((q, i) =>
      i === index
        ? { name: name.trim(), institution: school.trim(), year }
        : q
    )

    setQualifications(updated)
    localStorage.setItem('candidateQualifications', JSON.stringify(updated))
  }

  function deleteQualification(index) {
    if (!window.confirm('Delete this qualification?')) return
    const updated = qualifications.filter((_, i) => i !== index)
    setQualifications(updated)
    localStorage.setItem('candidateQualifications', JSON.stringify(updated))
  }

  // Add project
  function addProject(event) {
    event.preventDefault()

    if (!projectName.trim()) {
      alert('Please enter a project name.')
      return
    }

    const updated = [
      ...projects,
      {
        name: projectName.trim(),
        description: projectDescription.trim(),
        link: projectLink.trim().replace(/\.git$/, '')
      }
    ]

    setProjects(updated)
    localStorage.setItem('candidateProjects', JSON.stringify(updated))
    setProjectName('')
    setProjectDescription('')
    setProjectLink('')
  }

  function editProject(index) {
    const project = projects[index]
    const name = prompt('Project name:', project.name)
    if (name === null || !name.trim()) return

    const description = prompt('Project description:', project.description)
    if (description === null) return

    const link = prompt('Project link:', project.link)
    if (link === null) return

    const updated = projects.map((p, i) =>
      i === index
        ? {
            name: name.trim(),
            description: description.trim(),
            link: link.trim().replace(/\.git$/, '')
          }
        : p
    )

    setProjects(updated)
    localStorage.setItem('candidateProjects', JSON.stringify(updated))
  }

  function deleteProject(index) {
    if (!window.confirm('Delete this project?')) return
    const updated = projects.filter((_, i) => i !== index)
    setProjects(updated)
    localStorage.setItem('candidateProjects', JSON.stringify(updated))
  }

  // GitHub Analysis
  async function analyzeGitHub() {
    if (!githubUsername.trim()) {
      setGithubError('Please enter a GitHub username.')
      return
    }

    setGithubLoading(true)
    setGithubError('')
    setGithubData(null)

    try {
      const username = encodeURIComponent(githubUsername.trim())

      const userResponse = await fetch(
        `https://api.github.com/users/${username}`
      )

      if (!userResponse.ok) {
        throw new Error('GitHub user not found. Check the username.')
      }

      const user = await userResponse.json()

      const reposResponse = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
      )

      if (!reposResponse.ok) {
        throw new Error('Could not retrieve GitHub repositories.')
      }

      const repositories = await reposResponse.json()
      const languageCounts = {}

      repositories.forEach(repo => {
        if (repo.language) {
          languageCounts[repo.language] =
            (languageCounts[repo.language] || 0) + 1
        }
      })

      setGithubData({
        name: user.name || user.login,
        username: user.login,
        publicRepos: user.public_repos,
        avatar: user.avatar_url,
        profileUrl: user.html_url,
        languages: languageCounts,
        repositories
      })
    } catch (error) {
      setGithubError(error.message)
    } finally {
      setGithubLoading(false)
    }
  }

  // Skills Assessment
  function submitAssessment(event) {
    event.preventDefault()

    const score = assessmentQuestions.reduce(
      (total, question) =>
        total + (selectedAnswers[question.id] === question.answer ? 1 : 0),
      0
    )

    const percentage = Math.round(
      (score / assessmentQuestions.length) * 100
    )

    const level =
      percentage >= 80 ? 'Advanced' :
      percentage >= 50 ? 'Intermediate' : 'Beginner'

    const result = {
      score,
      total: assessmentQuestions.length,
      percentage,
      level,
      date: new Date().toLocaleDateString()
    }

    setAssessmentResult(result)
    localStorage.setItem('assessmentResult', JSON.stringify(result))
  }

  function resetAssessment() {
    setSelectedAnswers({})
    setAssessmentResult(null)
    localStorage.removeItem('assessmentResult')
  }

  // Generate Passport
  function generatePassport() {
    if (!profile.fullName.trim()) {
      alert('Please complete your professional profile first.')
      return
    }

    const passport = {
      profile,
      skills,
      qualifications,
      projects,
      assessmentResult,
      github: githubData
        ? {
            username: githubData.username,
            publicRepos: githubData.publicRepos,
            languages: githubData.languages,
            profileUrl: githubData.profileUrl
          }
        : null,
      createdAt: new Date().toLocaleDateString()
    }

    const encodedData = encodeURIComponent(JSON.stringify(passport))
    const link =
      `${window.location.origin}${window.location.pathname}#passport=${encodedData}`

    setPassportLink(link)
  }

  async function copyPassportLink() {
    try {
      await navigator.clipboard.writeText(passportLink)
      alert('Passport link copied successfully!')
    } catch {
      window.prompt('Copy your passport link:', passportLink)
    }
  }

  // Shared Passport View
  if (sharedPassport) {
    return (
      <div className="app">
        <header className="header">
          <h2>AI Skill Passport</h2>
          <span>Your skills deserve an opportunity.</span>
        </header>

        <main className="content">
          <section className="profile-section">
            <h1>Digital Skills Passport</h1>
            <h2>{sharedPassport.profile?.fullName}</h2>
            <p><strong>Headline:</strong> {sharedPassport.profile?.headline}</p>
            <p><strong>Country:</strong> {sharedPassport.profile?.country}</p>
            <p><strong>Location:</strong> {sharedPassport.profile?.location}</p>
            <p><strong>Experience:</strong> {sharedPassport.profile?.experience || 'Not provided'} years</p>
            <h3>Biography</h3>
            <p>{sharedPassport.profile?.bio || 'No biography provided.'}</p>

            <h3>Skills</h3>
            {sharedPassport.skills?.map((skill, index) => (
              <p key={index}>{skill.name} — {skill.level}</p>
            ))}

            <h3>Qualifications</h3>
            {sharedPassport.qualifications?.map((item, index) => (
              <p key={index}>
                {item.name} — {item.institution} — {item.year}
              </p>
            ))}

            <h3>Projects and Evidence</h3>
            {sharedPassport.projects?.map((project, index) => (
              <div className="repository-item" key={index}>
                <strong>{project.name}</strong>
                <p>{project.description}</p>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">
                    View Project
                  </a>
                )}
              </div>
            ))}

            <h3>GitHub Evidence</h3>
            {sharedPassport.github ? (
              <>
                <p>Username: {sharedPassport.github.username}</p>
                <p>Public repositories: {sharedPassport.github.publicRepos}</p>
                <a href={sharedPassport.github.profileUrl} target="_blank" rel="noreferrer">
                  View GitHub Profile
                </a>
                {Object.entries(sharedPassport.github.languages || {}).map(
                  ([language, count]) => (
                    <p key={language}>{language}: {count} repositories</p>
                  )
                )}
              </>
            ) : <p>GitHub analysis has not been added.</p>}

            <h3>Skills Assessment</h3>
            {sharedPassport.assessmentResult ? (
              <>
                <h2>
                  {sharedPassport.assessmentResult.score} / {sharedPassport.assessmentResult.total}
                </h2>
                <p>{sharedPassport.assessmentResult.percentage}% — {sharedPassport.assessmentResult.level}</p>
                <p>Completed: {sharedPassport.assessmentResult.date}</p>
              </>
            ) : <p>No assessment result available.</p>}

            <p>Passport created: {sharedPassport.createdAt}</p>
            <button type="button" onClick={() => window.print()}>
              Print / Save as PDF
            </button>
          </section>
        </main>
      </div>
    )
  }

  // Main Dashboard
  return (
    <div className="app">
      <header className="header">
        <h2>AI Skill Passport</h2>
        <span>Your skills deserve an opportunity.</span>
      </header>

      <main className="dashboard">
        <aside className="sidebar">
          <h3>Dashboard</h3>
          <p>Overview</p>
          <p>My Profile</p>
          <p>My Qualifications</p>
          <p>My Skills</p>
          <p>My Projects</p>
          <p>GitHub Analysis</p>
          <p>Skills Assessment</p>
          <p>Credential Mapping</p>
          <p>Bridging Pathways</p>
          <p>My Digital Passport</p>
          <p>Settings</p>
        </aside>

        <section className="content">
          <h1>Welcome to AI Skill Passport</h1>
          <p>
            Build your professional profile, demonstrate your skills,
            and connect your talent to opportunities.
          </p>

          <div className="cards">
            <div className="card">
              <h3>My Skills</h3>
              <p>Document your professional and technical skills.</p>
            </div>
            <div className="card">
              <h3>My Qualifications</h3>
              <p>Record your education and certificates.</p>
            </div>
            <div className="card">
              <h3>My Projects</h3>
              <p>Show real projects that demonstrate your abilities.</p>
            </div>
            <div className="card">
              <h3>My Digital Passport</h3>
              <p>Build a shareable record of your skills and evidence.</p>
            </div>
          </div>

          {/* Professional Profile */}
          <section className="profile-section">
            <h2>My Professional Profile</h2>
            <p>Enter your professional information below.</p>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input name="fullName" value={profile.fullName} onChange={handleProfileChange} required />

              <label>Country of Origin</label>
              <input name="country" value={profile.country} onChange={handleProfileChange} />

              <label>Current Location</label>
              <input name="location" value={profile.location} onChange={handleProfileChange} />

              <label>Professional Headline</label>
              <input name="headline" value={profile.headline} onChange={handleProfileChange} />

              <label>Years of Experience</label>
              <input type="number" min="0" name="experience" value={profile.experience} onChange={handleProfileChange} />

              <label>Professional Biography</label>
              <textarea name="bio" rows="5" value={profile.bio} onChange={handleProfileChange} />

              <button type="submit">Save My Profile</button>
              {saved && <p className="success-message">Your profile has been saved!</p>}
            </form>
          </section>

          {/* Skills */}
          <section className="profile-section">
            <h2>My Skills</h2>
            <form onSubmit={addSkill}>
              <label>Skill Name</label>
              <input value={skillName} onChange={e => setSkillName(e.target.value)} required />

              <label>Proficiency Level</label>
              <select value={skillLevel} onChange={e => setSkillLevel(e.target.value)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <button type="submit">Add Skill</button>
            </form>

            <h3>My Added Skills</h3>
            {skills.map((skill, index) => (
              <div className="repository-item" key={index}>
                <p>{skill.name} — {skill.level}</p>
                <button type="button" onClick={() => editSkill(index)}>Edit</button>
                <button type="button" onClick={() => deleteSkill(index)}>Delete</button>
              </div>
            ))}
          </section>

          {/* Qualifications */}
          <section className="profile-section">
            <h2>My Qualifications</h2>
            <form onSubmit={addQualification}>
              <label>Qualification Name</label>
              <input value={qualificationName} onChange={e => setQualificationName(e.target.value)} required />

              <label>Institution</label>
              <input value={institution} onChange={e => setInstitution(e.target.value)} />

              <label>Year Completed</label>
              <input type="number" value={yearCompleted} onChange={e => setYearCompleted(e.target.value)} />

              <button type="submit">Add Qualification</button>
            </form>

            <h3>My Added Qualifications</h3>
            {qualifications.map((item, index) => (
              <div className="repository-item" key={index}>
                <p>{item.name} — {item.institution} — {item.year}</p>
                <button type="button" onClick={() => editQualification(index)}>Edit</button>
                <button type="button" onClick={() => deleteQualification(index)}>Delete</button>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="profile-section">
            <h2>My Projects</h2>
            <form onSubmit={addProject}>
              <label>Project Name</label>
              <input value={projectName} onChange={e => setProjectName(e.target.value)} required />

              <label>Project Description</label>
              <textarea rows="4" value={projectDescription} onChange={e => setProjectDescription(e.target.value)} />

              <label>Project Link</label>
              <input type="url" value={projectLink} onChange={e => setProjectLink(e.target.value)} placeholder="https://github.com/username/project" />

              <button type="submit">Add Project</button>
            </form>

            <h3>My Added Projects</h3>
            {projects.map((project, index) => (
              <div className="repository-item" key={index}>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                {project.link && <a href={project.link} target="_blank" rel="noreferrer">View Project</a>}
                <br />
                <button type="button" onClick={() => editProject(index)}>Edit</button>
                <button type="button" onClick={() => deleteProject(index)}>Delete</button>
              </div>
            ))}
          </section>

          {/* GitHub Analysis */}
          <section className="profile-section">
            <h2>GitHub Analysis</h2>
            <p>Analyze your public GitHub repositories and programming languages.</p>

            <form onSubmit={e => { e.preventDefault(); analyzeGitHub() }}>
              <label>GitHub Username</label>
              <input value={githubUsername} onChange={e => setGithubUsername(e.target.value)} />
              <button type="submit" disabled={githubLoading}>
                {githubLoading ? 'Analyzing...' : 'Analyze GitHub'}
              </button>
            </form>

            {githubError && <p className="error-message">{githubError}</p>}

            {githubData && (
              <div>
                <div className="github-profile">
                  <img src={githubData.avatar} alt="GitHub avatar" width="65" height="65" />
                  <div>
                    <strong>{githubData.name}</strong>
                    <p>@{githubData.username}</p>
                    <a href={githubData.profileUrl} target="_blank" rel="noreferrer">View GitHub Profile</a>
                  </div>
                </div>

                <h3>Public Repositories: {githubData.publicRepos}</h3>
                <h3>Programming Languages</h3>
                {Object.entries(githubData.languages).map(([language, count]) => (
                  <p key={language}>{language}: {count} repositories</p>
                ))}

                <h3>Repositories</h3>
                {githubData.repositories.map(repo => (
                  <div className="repository-item" key={repo.id}>
                    <h4>{repo.name}</h4>
                    <p>{repo.description || 'No description provided.'}</p>
                    <p>Language: {repo.language || 'Not specified'}</p>
                    <a href={repo.html_url} target="_blank" rel="noreferrer">Open Repository</a>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Skills Assessment */}
          <section className="profile-section">
            <h2>Skills Assessment</h2>
            <p>Answer these six questions to assess your Python, HTML and JavaScript knowledge.</p>

            <form onSubmit={submitAssessment}>
              {assessmentQuestions.map(question => (
                <div className="repository-item" key={question.id}>
                  <h3>{question.skill}</h3>
                  <p><strong>{question.id}. {question.question}</strong></p>
                  {question.options.map(option => (
                    <label key={option} style={{ display: 'block', marginBottom: '10px' }}>
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={selectedAnswers[question.id] === option}
                        onChange={() => setSelectedAnswers(previous => ({
                          ...previous,
                          [question.id]: option
                        }))}
                        required
                      />
                      {' '}{option}
                    </label>
                  ))}
                </div>
              ))}
              <button type="submit">Submit Assessment</button>
            </form>

            {assessmentResult && (
              <div className="repository-item">
                <h3>Your Assessment Result</h3>
                <h2>{assessmentResult.score} / {assessmentResult.total}</h2>
                <p>Score: {assessmentResult.percentage}%</p>
                <p>Proficiency: {assessmentResult.level}</p>
                <p>Completed: {assessmentResult.date}</p>
                <button type="button" onClick={resetAssessment}>Take Assessment Again</button>
              </div>
            )}
          </section>

          {/* Digital Passport */}
          <section className="profile-section">
            <h2>My Digital Passport</h2>
            <p>Build a shareable record of your skills and evidence.</p>

            <div className="repository-item">
              <h3>Passport Summary</h3>
              <p><strong>Name:</strong> {profile.fullName}</p>
              <p><strong>Professional Headline:</strong> {profile.headline}</p>
              <p><strong>Country:</strong> {profile.country}</p>
              <p><strong>Location:</strong> {profile.location}</p>
              <p><strong>Skills:</strong> {skills.length}</p>
              <p><strong>Qualifications:</strong> {qualifications.length}</p>
              <p><strong>Projects:</strong> {projects.length}</p>
              <p><strong>GitHub:</strong> {githubData?.username || githubUsername}</p>
              <p>
                <strong>Assessment:</strong>{' '}
                {assessmentResult
                  ? `${assessmentResult.percentage}% — ${assessmentResult.level}`
                  : 'Not completed'}
              </p>
            </div>

            <h3>Skills Evidence</h3>
            {skills.map((skill, index) => (
              <p key={index}>{skill.name} — {skill.level}</p>
            ))}

            <h3>Qualifications</h3>
            {qualifications.map((item, index) => (
              <p key={index}>{item.name} — {item.institution} — {item.year}</p>
            ))}

            <h3>Projects and Evidence</h3>
            {projects.map((project, index) => (
              <div className="repository-item" key={index}>
                <strong>{project.name}</strong>
                <p>{project.description}</p>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">View Project Evidence</a>
                )}
              </div>
            ))}

            <h3>Skills Assessment</h3>
            {assessmentResult ? (
              <div className="repository-item">
                <h2>{assessmentResult.score}/{assessmentResult.total}</h2>
                <p>{assessmentResult.percentage}% — {assessmentResult.level}</p>
                <p>Completed: {assessmentResult.date}</p>
              </div>
            ) : <p>No assessment result available.</p>}

            <h3>GitHub Evidence</h3>
            {githubData ? (
              <div className="repository-item">
                <p>Username: {githubData.username}</p>
                <p>Public repositories: {githubData.publicRepos}</p>
                <a href={githubData.profileUrl} target="_blank" rel="noreferrer">View GitHub Profile</a>
              </div>
            ) : <p>Run GitHub Analysis before generating your passport to include GitHub evidence.</p>}

            <button type="button" onClick={generatePassport}>Generate Shareable Passport</button>

            {passportLink && (
              <div className="repository-item">
                <h3>Your Passport Link Is Ready</h3>
                <input type="text" value={passportLink} readOnly />
                <button type="button" onClick={copyPassportLink}>Copy Passport Link</button>
              </div>
            )}

            <button type="button" onClick={() => window.print()}>
              Print / Save as PDF
            </button>
          </section>
        </section>
      </main>
    </div>
  )
}

export default App
