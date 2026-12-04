import StudentProfileCard from './StudentProfileCard.jsx';

function App() {
  return (
    <div className="directory">
      <header className="directory-head">
        <p className="kicker">Web Programming · Task 11-A</p>
        <h1>Student Directory</h1>
        <p className="lede">
          Three profile cards rendered from one <code>StudentProfileCard</code> component.
          Every value below is passed in as a prop.
        </p>
      </header>

      <div className="card-grid">
        {/* Replace with YOUR information: */}
        <StudentProfileCard
          name="Mahmudjon Okhunov"
          studentId="202537229"
          major="Computer Engineering"
          year={2}
          gpa={3.75}
        />

        {/* Add 2 more cards for classmates (use their real names): */}
        <StudentProfileCard
          name="Seo-yeon Park"
          studentId="202531104"
          major="Computer Engineering"
          year={2}
          gpa={3.5}
        />
        <StudentProfileCard
          name="Dilnoza Karimova"
          studentId="202533871"
          major="Software Engineering"
          year={3}
          gpa={3.9}
        />
      </div>

      <footer className="directory-foot">
        <span>K0126002 · Gachon University</span>
        <span>React components &amp; props</span>
      </footer>
    </div>
  );
}

export default App;
