import "./TeamMemberCard.css";
import ContactButton from "./ContactButton";

function TeamMemberCard({ name, role, email }) {
  return (
    <div className="team-member">
      <h2>{name}</h2>

      <p>{role}</p>

      <p>{email}</p>

      <ContactButton email={email} />
    </div>
  );
}

export default TeamMemberCard;
