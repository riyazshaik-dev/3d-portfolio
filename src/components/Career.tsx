import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Development Intern</h4>
                <h5>Scholar Mind</h5>
              </div>
              <h3>Dec 2025 – Mar 2026</h3>
            </div>
            <p>
              Engineered 3+ full-stack web applications using Flask and JavaScript. 
              Designed and deployed RESTful APIs for seamless data exchange. Developed Smart Job Portal 
              with secure JWT authentication and role-based access control. Built fully responsive UI 
              components using Bootstrap and custom CSS. Debugged and resolved 15+ issues to improve 
              overall reliability and performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AWS DevOps Intern</h4>
                <h5>REAHAPP Software Solutions</h5>
              </div>
              <h3>Apr 2025 – Jun 2025</h3>
            </div>
            <p>
              Provisioned and managed scalable cloud infrastructure on AWS (EC2, S3, VPC). 
              Built end-to-end CI/CD pipelines using AWS CodePipeline, reducing deployment time by ~40%. 
              Monitored application health and performance using CloudWatch dashboards and alarms. 
              Optimized cloud resource utilization by right-sizing EC2 instances and configuring S3 lifecycle policies.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Forensic Technology & Data Analysis Virtual Intern</h4>
                <h5>Deloitte</h5>
              </div>
              <h3>Jun 2024 – Aug 2024</h3>
            </div>
            <p>
              Analyzed large-scale datasets using Excel and Tableau to surface patterns and deliver 
              actionable insights. Designed and published interactive Tableau dashboards to visualize 
              complex forensic data, enabling faster decision-making by non-technical stakeholders. 
              Performed end-to-end data quality operations including classification, validation, and cleaning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Education</h4>
                <h5>BCA · CGPA: 7.6/10</h5>
              </div>
              <h3>Expected 2026</h3>
            </div>
            <p>
              Bachelor of Computer Applications from National Degree College, Nandyal • 
              Rayalaseema University, Kurnool. 
              Certifications: Oracle Cloud Infrastructure – AI Foundations Associate (2024), 
              Oracle Cloud Foundations Associate (2024), AWS DevOps Internship Certificate (2025), 
              Full Stack Web Development (2026).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
