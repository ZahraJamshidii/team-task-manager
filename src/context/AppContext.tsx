import type { AppContextType } from "./types";

export const AppContext =
  createContext<AppContextType | null>(null);

import {
  createContext,
  useEffect,
  useReducer,
} from "react";
import type { ReactNode } from "react";

import { initialState } from "./initialState";
import { appReducer } from "./appReducer";
import { saveJSON } from "../utils/storage";

const APP_DATA_KEY = "ttm_app_data";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({
  children,
}: AppProviderProps) {

  const [state, dispatch] =
    useReducer(
      appReducer,
      initialState
    );

  useEffect(() => {
    saveJSON(APP_DATA_KEY, {
      members: state.members,
      projects: state.projects,
      tasks: state.tasks,
    });
  }, [state.members, state.projects, state.tasks]);

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
