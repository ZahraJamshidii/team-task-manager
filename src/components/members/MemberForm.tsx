import { useEffect, useState } from "react";

import { useApp } from "../../hooks/useApp";

import type { Role } from "../../types";

import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Select from "../ui/Select";

function MemberForm() {
  const {
    state: { editingMember },
    dispatch,
  } = useApp();

  const [name, setName] = useState("");

  const [role, setRole] =
    useState<Role>("member");

  useEffect(() => {
    if (editingMember) {
      setName(editingMember.name);
      setRole(editingMember.role);
    } else {
      setName("");
      setRole("member");
    }
  }, [editingMember]);

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!name.trim()) return;

    if (editingMember) {
      dispatch({
        type: "UPDATE_MEMBER",
        payload: {
          ...editingMember,
          name,
          role,
        },
      });

      dispatch({
        type: "SET_EDITING_MEMBER",
        payload: null,
      });
    } else {
      dispatch({
        type: "ADD_MEMBER",
        payload: {
          id: crypto.randomUUID(),
          name,
          role,
        },
      });
    }

    setName("");
    setRole("member");
  }

  function handleCancel() {
    dispatch({
      type: "SET_EDITING_MEMBER",
      payload: null,
    });

    setName("");
    setRole("member");
  }

  return (
    <Card>
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <h2 className="text-2xl font-bold text-slate-800">
          {editingMember
            ? "Edit Member"
            : "Add New Member"}
        </h2>

        <Input
          placeholder="Member Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <Select
          value={role}
          onChange={(e) =>
            setRole(e.target.value as Role)
          }
        >
          <option value="member">
            Member
          </option>

          <option value="manager">
            Manager
          </option>
        </Select>

        <div className="flex gap-3">
          <Button
            type="submit"
            variant="success"
          >
            {editingMember
              ? "Update Member"
              : "Add Member"}
          </Button>

          {editingMember && (
            <Button
              type="button"
              variant="primary"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

export default MemberForm;