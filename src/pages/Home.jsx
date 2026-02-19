import CardComponent from "../components/CardComponent";

function Home() {
  return (
    <div className="section-container">
      <div className="text-center mb-5 mt-4">
        <h1 className="dashboard-title" style={{ fontSize: "3.5rem", marginBottom: "10px" }}>
          Gautam Sharma
        </h1>
        <p className="muted fs-5">College Student | AI/ML & React Developer</p>
      </div>

      <div className="dashboard-grid mt-5">
        <CardComponent title="👨‍💻 About Me">
          <p className="muted">
            I am a college student deeply passionate about programming, specializing in the intersection of Web Development and Artificial Intelligence. I build intelligent, responsive applications.
          </p>
        </CardComponent>

        <CardComponent title="⚙️ Technical Arsenal">
          <div className="d-flex flex-wrap gap-2 mt-2">
            {["Python", "React", "Machine Learning", "Data Science", "SQL", "Git"].map(skill => (
              <span key={skill} className="badge bg-secondary opacity-75 p-2 px-3 rounded-pill">
                {skill}
              </span>
            ))}
          </div>
        </CardComponent>

        <CardComponent title="🏆 Core Focus">
          <ul className="muted mt-2" style={{ paddingLeft: "20px" }}>
            <li>Architecting scalable React architectures.</li>
            <li>Training and deploying machine learning models.</li>
            <li>Optimizing complex application state management.</li>
          </ul>
        </CardComponent>
      </div>
    </div>
  );
}

export default Home;