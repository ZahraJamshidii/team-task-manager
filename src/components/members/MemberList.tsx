import { useApp } from "../../hooks/useApp";
import MemberItem from "./MemberItem";

function MemberList() {
  const { state } = useApp();

  if (state.members.length === 0) {
    return <p>No members added yet.</p>;
  }

  return (
    <div className="space-y-5">
      {state.members.map((member) => (
        <MemberItem
          key={member.id}
          member={member}
        />
      ))}
    </div>
  );
}

export default MemberList;