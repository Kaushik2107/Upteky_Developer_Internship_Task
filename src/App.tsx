import { useEffect, useReducer, useState } from 'react';
import { demoFallbackApplicants, loadManualApplicants, loadStoredBoolean, mapDummyUserToApplicant, persistManualApplicants, persistStoredBoolean } from './data';
import { dashboardReducer, type DashboardState } from './reducer';
import type { Applicant, DummyUser } from './types';
import { ApplicantForm } from './components/ApplicantForm';
import { AuthGate } from './components/AuthGate';
import { Dashboard } from './components/Dashboard';

interface DummyUsersResponse {
  users: DummyUser[];
}

function createInitialState(): DashboardState {
  return {
    applicants: [],
    applicantsHydrated: false,
    selectedId: null,
    query: '',
    statusFilter: 'All',
    skillFilter: '',
    page: 1,
    pageSize: 8,
    loading: false,
    error: null,
    formOpen: false,
    authenticated: loadStoredBoolean('auth', false),
    darkMode: loadStoredBoolean('theme', false),
  };
}

export default function App() {
  const [state, dispatch] = useReducer(dashboardReducer, undefined, createInitialState);
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
    persistStoredBoolean('theme', state.darkMode);
  }, [state.darkMode]);

  useEffect(() => {
    persistStoredBoolean('auth', state.authenticated);
  }, [state.authenticated]);

  useEffect(() => {
    if (state.applicantsHydrated) {
      persistManualApplicants(state.applicants);
    }
  }, [state.applicants, state.applicantsHydrated]);

  useEffect(() => {
    if (!state.authenticated) {
      return;
    }

    const controller = new AbortController();

    async function loadApplicants() {
      dispatch({ type: 'REQUEST_APPLICANTS' });

      try {
        const response = await fetch('https://dummyjson.com/users?limit=24', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`DummyJSON returned ${response.status}`);
        }

        const data = (await response.json()) as DummyUsersResponse;
        const apiApplicants = data.users.map(mapDummyUserToApplicant);
        const manualApplicants = loadManualApplicants();
        dispatch({ type: 'RECEIVE_APPLICANTS', applicants: mergeApplicants(apiApplicants, manualApplicants) });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }

        const manualApplicants = loadManualApplicants();
        dispatch({
          type: 'APPLICANTS_ERROR',
          message: 'Public API data could not be loaded, so the dashboard is showing a local fallback dataset.',
          fallback: mergeApplicants(demoFallbackApplicants, manualApplicants),
        });
      }
    }

    void loadApplicants();

    return () => controller.abort();
  }, [refreshToken, state.authenticated]);

  function handleAddApplicant(applicant: Applicant) {
    dispatch({ type: 'ADD_APPLICANT', applicant });
  }

  function handleToggleTheme() {
    dispatch({ type: 'SET_THEME', value: !state.darkMode });
  }

  if (!state.authenticated) {
    return <AuthGate darkMode={state.darkMode} onToggleTheme={handleToggleTheme} onLogin={() => dispatch({ type: 'LOGIN' })} />;
  }

  return (
    <>
      <Dashboard
        state={state}
        dispatch={dispatch}
        onRefresh={() => setRefreshToken((current) => current + 1)}
        onToggleTheme={handleToggleTheme}
      />
      {state.formOpen ? <ApplicantForm onClose={() => dispatch({ type: 'CLOSE_FORM' })} onSubmit={handleAddApplicant} /> : null}
    </>
  );
}

function mergeApplicants(apiApplicants: Applicant[], manualApplicants: Applicant[]): Applicant[] {
  const manualIds = new Set(manualApplicants.map((applicant) => applicant.id));
  return [...manualApplicants, ...apiApplicants.filter((applicant) => !manualIds.has(applicant.id))];
}
