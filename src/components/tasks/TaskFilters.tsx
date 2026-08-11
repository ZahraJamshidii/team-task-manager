import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

import type {
  Status,
  Priority,
} from "../../types";

interface TaskFiltersProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;

  status: Status | "";
  setStatus: React.Dispatch<
    React.SetStateAction<Status | "">
  >;

  priority: Priority | "";
  setPriority: React.Dispatch<
    React.SetStateAction<Priority | "">
  >;

  memberId: string;
  setMemberId: React.Dispatch<
    React.SetStateAction<string>
  >;

  fromDate: string;
  setFromDate: React.Dispatch<
    React.SetStateAction<string>
  >;

  toDate: string;
  setToDate: React.Dispatch<
    React.SetStateAction<string>
  >;

  members: {
    id: string;
    name: string;
  }[];
}

function TaskFilters({
  search,
  setSearch,

  status,
  setStatus,

  priority,
  setPriority,

  memberId,
  setMemberId,

  fromDate,
  setFromDate,

  toDate,
  setToDate,

  members,
}: TaskFiltersProps) {
  function resetFilters() {
    setSearch("");
    setStatus("");
    setPriority("");
    setMemberId("");
    setFromDate("");
    setToDate("");
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        Search & Filters
      </h2>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        <Input
          placeholder="🔍 Search by title..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <Select
          label="Status"
          value={status}
          onChange={(e) =>
            setStatus(
              e.target.value as Status | ""
            )
          }
        >
          <option value="">
            All Status
          </option>

          <option value="todo">
            Todo
          </option>

          <option value="in-progress">
            In Progress
          </option>

          <option value="done">
            Done
          </option>

        </Select>

        <Select
          label="Priority"
          value={priority}
          onChange={(e) =>
            setPriority(
              e.target.value as Priority | ""
            )
          }
        >
          <option value="">
            All Priorities
          </option>

          <option value="low">
            Low
          </option>

          <option value="medium">
            Medium
          </option>

          <option value="high">
            High
          </option>

        </Select>

        <Select
          label="Assigned Member"
          value={memberId}
          onChange={(e) =>
            setMemberId(e.target.value)
          }
        >
          <option value="">
            All Members
          </option>

          {members.map((member) => (
            <option
              key={member.id}
              value={member.id}
            >
              {member.name}
            </option>
          ))}
        </Select>

        <Input
          label="From Date"
          type="date"
          value={fromDate}
          onChange={(e) =>
            setFromDate(e.target.value)
          }
        />

        <Input
          label="To Date"
          type="date"
          value={toDate}
          onChange={(e) =>
            setToDate(e.target.value)
          }
        />

      </div>

      <div className="mt-6 flex justify-end">

        <Button
          type="button"
          variant="warning"
          onClick={resetFilters}
        >
          Reset Filters
        </Button>

      </div>

    </div>
  );
}

export default TaskFilters;