import type { AppState } from "./types";
import { loadJSON } from "../utils/storage";
import type { Member, Project, Task } from "../types";

const APP_DATA_KEY = "ttm_app_data";

interface PersistedAppData {
  members: Member[];
  projects: Project[];
  tasks: Task[];
}

const persisted = loadJSON<PersistedAppData>(APP_DATA_KEY, {
  members: [],
  projects: [],
  tasks: [],
});

export const initialState: AppState = {
  members: persisted.members,
  projects: persisted.projects,
  tasks: persisted.tasks,
  editingMember: null,
  editingProject: null,
  editingTask: null,
};
