// Task 11-A — React Components & Props
// Exactly five props: name, studentId, major, year, gpa.
function StudentProfileCard({ name, studentId, major, year, gpa }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="profile-card">
      <div className="card-header">
        <span className="card-monogram" aria-hidden="true">{initials}</span>
        <div>
          <h2 className="student-name">{name}</h2>
          <span className="student-id">ID: {studentId}</span>
        </div>
      </div>
      <div className="card-body">
        <p><strong>Major:</strong> {major}</p>
        <p><strong>Year:</strong> {year}</p>
        <p><strong>GPA:</strong> {gpa}</p>
      </div>
    </div>
  );
}

export default StudentProfileCard;
