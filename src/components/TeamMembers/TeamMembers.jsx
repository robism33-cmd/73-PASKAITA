import "./TeamMembers.css";
import TeamMemberCard from "./TeamMemberCard";

function TeamMembers() {
  const members = [
    {
      id: 1,
      name: "Anna Smith",
      role: "Frontend Developer",
      email: "anna@email.com",
    },
    {
      id: 2,
      name: "John Doe",
      role: "Backend Developer",
      email: "john@email.com",
    },
    {
      id: 3,
      name: "Lisa Brown",
      role: "UI Designer",
      email: "lisa@email.com",
    },
    {
      id: 4,
      name: "Mike Taylor",
      role: "Project Manager",
      email: "mike@email.com",
    },
  ];

  return (
    <div className="team-container">
      <h1>Our Team</h1>

      <div className="team-grid">
        {members.map((member) => (
          <TeamMemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            email={member.email}
          />
        ))}
      </div>
    </div>
  );
}

export default TeamMembers;
