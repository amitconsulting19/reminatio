export type ProjectRole = 'risk_manager' | 'pmo_admin' | 'strategy_analyst' | 'super_admin';
export const ROLE_LABELS: Record<ProjectRole, string> = {
  risk_manager: 'Risk Manager', pmo_admin: 'PMO Admin', strategy_analyst: 'Strategy Analyst', super_admin: 'Super Admin',
};
export function mayReadProject(role: ProjectRole, owner: string, user: string) {
  return role !== 'risk_manager' || owner === user;
}
export function mayEditProject(role: ProjectRole, owner: string, user: string) {
  return role === 'super_admin' || (role === 'risk_manager' && owner === user);
}