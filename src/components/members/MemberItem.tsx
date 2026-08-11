import { useApp } from "../../hooks/useApp";

import type { Member } from "../../types";

import Button from "../ui/Button";
import Card from "../ui/Card";

interface MemberItemProps {
  member: Member;
}

function MemberItem({ member }: MemberItemProps) {
  const { dispatch } = useApp();

  function handleDelete() {
    dispatch({
      type: "DELETE_MEMBER",
      payload: member.id,
    });
  }

  function handleEdit() {
  dispatch({
    type: "SET_EDITING_MEMBER",
    payload: member,
  });

    window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

  return (
    <Card>
      <div className="flex items-center justify-between">
        {/* Member Info */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            {member.name}
          </h3>

          <span
            className={`
              inline-block
              mt-2
              rounded-full
              px-3
              py-1
              text-sm
              font-medium
              ${
                member.role === "manager"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-emerald-100 text-emerald-700"
              }
            `}
          >
            {member.role === "manager"
              ? "Manager"
              : "Member"}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
            <Button
            variant="warning"
            onClick={handleEdit}
            >
            Edit
            </Button>

          <Button
            variant="danger"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default MemberItem;