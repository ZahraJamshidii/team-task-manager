import type { Dispatch } from "react";

import type {
  Member,
  Project,
  Task,
} from "../types";

/* =========================
   App State
========================= */

export interface AppState {
  members: Member[];
  projects: Project[];
  tasks: Task[];
  
  editingMember: Member | null;
  editingProject: Project | null;
  editingTask: Task | null;

}


/* =========================
   Member Actions
========================= */

export type MemberAction =
  | {
      type: "ADD_MEMBER";
      payload: Member;
    }
  | {
      type: "UPDATE_MEMBER";
      payload: Member;
    }
  | {
      type: "DELETE_MEMBER";
      payload: string;
    }
  | {
      type: "SET_EDITING_MEMBER";
      payload: Member | null;
    };
    


/* =========================
   Project Actions
========================= */

export type ProjectAction =
  | {
      type: "ADD_PROJECT";
      payload: Project;
    }
| {
    type: "DELETE_PROJECT";
    payload: string;
  }

| {
    type: "UPDATE_PROJECT";
    payload: Project;
  }

| {
    type: "SET_EDITING_PROJECT";
    payload: Project | null;
  };

/* =========================
   Task Actions
========================= */

export type TaskAction =
  | {
      type: "ADD_TASK";
      payload: Task;
    }
  | {
    type: "UPDATE_TASK";
    payload: Task;
  }

| {
    type: "DELETE_TASK";
    payload: string;
  }

| {
    type: "SET_EDITING_TASK";
    payload: Task | null;
  };

/* =========================
   App Actions
========================= */

export type Action =
  | MemberAction
  | ProjectAction
  | TaskAction;

/* =========================
   Context Type
========================= */

export interface AppContextType {
  state: AppState;
  dispatch: Dispatch<Action>;
}