import type { Action, AppState } from "./types";

export function appReducer(
  state: AppState,
  action: Action
): AppState {
  switch (action.type) {
    case "ADD_MEMBER":
      return {
        ...state,
        members: [...state.members, action.payload],
      };

    case "ADD_PROJECT":
      return {
        ...state,
        projects: [...state.projects, action.payload],
      };

    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "UPDATE_TASK":
  return {
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === action.payload.id
        ? action.payload
        : task
    ),
  };

  case "DELETE_TASK":
  return {
    ...state,
    tasks: state.tasks.filter(
      (task) => task.id !== action.payload
    ),
  };

  case "SET_EDITING_TASK":
  return {
    ...state,
    editingTask: action.payload,
  };

    case "UPDATE_MEMBER":
    return {
        ...state,
        members: state.members.map((member) =>
        member.id === action.payload.id
            ? action.payload
            : member
        ),
    };
    case "SET_EDITING_MEMBER":
        return {
            ...state,
            editingMember: action.payload,
        };
    case "DELETE_MEMBER":
        return {
            ...state,
            members: state.members.filter(
            (member) => member.id !== action.payload
        ),
    };

        case "SET_EDITING_PROJECT":
        return {
            ...state,
            editingProject: action.payload,
        };

          case "DELETE_PROJECT":
        return {
            ...state,
            projects: state.projects.filter(
            (project) => project.id !== action.payload
        ),
    };


        case "UPDATE_PROJECT":
    return {
        ...state,
        projects: state.projects.map((project) =>
        project.id === action.payload.id
            ? action.payload
            : project
        ),
    };

    default:
      return state;
  }
}