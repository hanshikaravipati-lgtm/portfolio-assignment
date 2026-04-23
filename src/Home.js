import profileImg from "./assets/profile.jpg";
function Home() {
  return (
    <div className="container">
      <h1>My Portfolio</h1>

     <img
  src={profileImg}
  alt="Profile"
  className="profile-img"
/>

      <section>
        <h2>About Me</h2>
        <p>
          Hi, I am Hanshika Ravipati, a B.Tech Computer Science Engineering
          student at Mahindra University, Hyderabad. I am interested in web
          development, machine learning, software engineering, and building
          practical applications that solve real-world problems.
        </p>
      </section>

      <section>
        <h2>Research Interests</h2>
        <p>
          Machine Learning, Web Development, Software Engineering, REST API
          Development, and Database Systems
        </p>
      </section>

      <section>
        <h2>Personal Details</h2>
        <p><b>Name:</b> Hanshika Ravipati</p>
        <p><b>Phone:</b> 6305865880</p>
        <p><b>Personal Email:</b> se23ucse152@mahindrauniversity.edu.in</p>
        <p><b>College:</b> Mahindra University, Hyderabad</p>
        <p><b>Degree:</b> B.Tech in Computer Science Engineering</p>
        <p><b>CGPA:</b> 8.08/10</p>
        <p>
          <b>Skills:</b> C, Python, OOP, basic JavaScript, React.js, HTML, CSS,
          Node.js, Express.js, FastAPI, REST API Development, MySQL, MongoDB,
          VS Code, GitHub
        </p>
      </section>
    </div>
  );
}

export default Home;