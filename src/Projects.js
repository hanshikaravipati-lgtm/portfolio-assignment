function Projects() {
  return (
    <div className="container">
      <h1 className="page-title">My Projects</h1>
      <p className="subtitle">
        Here are some of the projects I have worked on.
      </p>

      <div className="projects-grid">
        <div className="project-card">
          <h2>Human Uncertainty-Aware Image Classification (CIFAR-10H)</h2>
          <p>
            Built a deep learning model to predict class probability
            distributions capturing human disagreement on the CIFAR-10H dataset.
          </p>
          <p>
            Compared KL Divergence, JS Divergence, and Cosine Similarity along
            with entropy and correlation metrics for performance evaluation.
          </p>
          <p>
            Visualized model behavior to study the impact of different loss
            functions on uncertainty-aware classification.
          </p>
          <a
            href="https://github.com/hanshikaravipati-lgtm/DNN_Project_CIFAR10H"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Project
          </a>
        </div>

        <div className="project-card">
          <h2>Expense Tracker API - QR Based Ticket Validation</h2>
          <p>
            Developed a full stack event management backend using Node.js and
            REST API concepts for efficient ticket and event handling.
          </p>
          <p>
            Implemented authentication, event creation and update modules, and
            QR-based ticket validation for secure entry management.
          </p>
          <p>
            Integrated payment features and automated email notifications to
            improve user experience and workflow efficiency.
          </p>
          <a
            href="https://github.com/hanshikaravipati-lgtm/event-management-platform"
            target="_blank"
            rel="noreferrer"
            className="project-btn"
          >
            View Project
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;