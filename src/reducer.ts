import type { Applicant, Status } from './types';

export interface DashboardState {
  applicants: Applicant[];
  applicantsHydrated: boolean;
  selectedId: string | null;
  query: string;
  statusFilter: Status | 'All';
  skillFilter: string;
  page: number;
  pageSize: number;
  loading: boolean;
  error: string | null;
  formOpen: boolean;
  authenticated: boolean;
  darkMode: boolean;
}

export type DashboardAction =
  | { type: 'LOGIN' }
  | { type: 'LOGOUT' }
  | { type: 'SET_THEME'; value: boolean }
  | { type: 'REQUEST_APPLICANTS' }
  | { type: 'RECEIVE_APPLICANTS'; applicants: Applicant[] }
  | { type: 'APPLICANTS_ERROR'; message: string; fallback: Applicant[] }
  | { type: 'SET_QUERY'; value: string }
  | { type: 'SET_STATUS'; value: Status | 'All' }
  | { type: 'SET_SKILL'; value: string }
  | { type: 'SET_PAGE'; value: number }
  | { type: 'SET_PAGE_SIZE'; value: number }
  | { type: 'SELECT_APPLICANT'; id: string }
  | { type: 'OPEN_FORM' }
  | { type: 'CLOSE_FORM' }
  | { type: 'ADD_APPLICANT'; applicant: Applicant };

function firstAvailableId(applicants: Applicant[], selectedId: string | null): string | null {
  if (selectedId && applicants.some((applicant) => applicant.id === selectedId)) {
    return selectedId;
  }

  return applicants[0]?.id ?? null;
}

export function dashboardReducer(state: DashboardState, action: DashboardAction): DashboardState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        authenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        authenticated: false,
      };
    case 'SET_THEME':
      return {
        ...state,
        darkMode: action.value,
      };
    case 'REQUEST_APPLICANTS':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'RECEIVE_APPLICANTS':
      return {
        ...state,
        applicants: action.applicants,
        applicantsHydrated: true,
        selectedId: firstAvailableId(action.applicants, state.selectedId),
        loading: false,
        error: null,
      };
    case 'APPLICANTS_ERROR':
      return {
        ...state,
        applicants: action.fallback,
        applicantsHydrated: true,
        selectedId: firstAvailableId(action.fallback, state.selectedId),
        loading: false,
        error: action.message,
      };
    case 'SET_QUERY':
      return {
        ...state,
        query: action.value,
        page: 1,
      };
    case 'SET_STATUS':
      return {
        ...state,
        statusFilter: action.value,
        page: 1,
      };
    case 'SET_SKILL':
      return {
        ...state,
        skillFilter: action.value,
        page: 1,
      };
    case 'SET_PAGE':
      return {
        ...state,
        page: action.value,
      };
    case 'SET_PAGE_SIZE':
      return {
        ...state,
        pageSize: action.value,
        page: 1,
      };
    case 'SELECT_APPLICANT':
      return {
        ...state,
        selectedId: action.id,
      };
    case 'OPEN_FORM':
      return {
        ...state,
        formOpen: true,
      };
    case 'CLOSE_FORM':
      return {
        ...state,
        formOpen: false,
      };
    case 'ADD_APPLICANT':
      return {
        ...state,
        applicants: [action.applicant, ...state.applicants],
        applicantsHydrated: true,
        selectedId: action.applicant.id,
        formOpen: false,
        page: 1,
      };
    default:
      return state;
  }
}
