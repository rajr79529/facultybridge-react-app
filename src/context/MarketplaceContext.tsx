import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { opportunities as initialOpportunities, pipelineCandidates, professors as initialProfessors } from '../data';
import type { Opportunity, PipelineCandidate, Professor, Role, Toast } from '../types';

type MarketplaceContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  professors: Professor[];
  opportunities: Opportunity[];
  pipeline: PipelineCandidate[];
  toasts: Toast[];
  toggleShortlist: (id: string) => void;
  inviteProfessor: (id: string) => void;
  toggleSavedOpportunity: (id: string) => void;
  applyToOpportunity: (id: string) => void;
  moveCandidate: (id: string, status: PipelineCandidate['status']) => void;
  notify: (title: string, message?: string, tone?: Toast['tone']) => void;
};

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('college');
  const [professors, setProfessors] = useState(initialProfessors);
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [pipeline, setPipeline] = useState(pipelineCandidates);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = useCallback((title: string, message?: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now();
    setToasts((items) => [...items, { id, title, message, tone }]);
    window.setTimeout(() => setToasts((items) => items.filter((toast) => toast.id !== id)), 3400);
  }, []);

  const toggleShortlist = (id: string) => {
    setProfessors((items) => items.map((professor) => professor.id === id ? { ...professor, shortlisted: !professor.shortlisted } : professor));
  };

  const inviteProfessor = (id: string) => {
    const professor = professors.find((item) => item.id === id);
    if (!professor) return;
    setProfessors((items) => items.map((item) => item.id === id ? { ...item, invited: true } : item));
    setPipeline((items) => {
      if (items.some((candidate) => candidate.professorId === id)) return items;
      return [{
        id: `pc-${Date.now()}`,
        professorId: professor.id,
        name: professor.name,
        avatar: professor.avatar,
        role: professor.title,
        course: 'New course requirement',
        status: 'Invited',
        match: professor.match,
        updated: 'Just now'
      }, ...items];
    });
    notify('Invitation sent', `${professor.name} has been added to your hiring pipeline.`);
  };

  const toggleSavedOpportunity = (id: string) => {
    setOpportunities((items) => items.map((opportunity) => opportunity.id === id ? { ...opportunity, saved: !opportunity.saved } : opportunity));
  };

  const applyToOpportunity = (id: string) => {
    const opportunity = opportunities.find((item) => item.id === id);
    if (!opportunity) return;
    setOpportunities((items) => items.map((item) => item.id === id ? { ...item, applied: true } : item));
    notify('Application submitted', `Your profile was shared with ${opportunity.college}.`);
  };

  const moveCandidate = (id: string, status: PipelineCandidate['status']) => {
    setPipeline((items) => items.map((candidate) => candidate.id === id ? { ...candidate, status, updated: 'Just now' } : candidate));
    notify('Pipeline updated', `Candidate moved to ${status}.`, 'info');
  };

  const value = useMemo(() => ({
    role,
    setRole,
    professors,
    opportunities,
    pipeline,
    toasts,
    toggleShortlist,
    inviteProfessor,
    toggleSavedOpportunity,
    applyToOpportunity,
    moveCandidate,
    notify
  }), [role, professors, opportunities, pipeline, toasts, notify]);

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) throw new Error('useMarketplace must be used within MarketplaceProvider');
  return context;
}
