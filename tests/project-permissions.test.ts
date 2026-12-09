import { describe, expect, test } from 'bun:test';
import { mayEditProject, mayReadProject, ROLE_LABELS } from '../src/lib/project-permissions';
describe('canonical four-role project permissions', () => {
  test('exactly four roles', () => expect(Object.values(ROLE_LABELS)).toEqual(['Risk Manager', 'PMO Admin', 'Strategy Analyst', 'Super Admin']));
  test('Risk Manager edits and reads only own projects', () => {
    expect(mayEditProject('risk_manager', 'owner', 'owner')).toBe(true);
    expect(mayEditProject('risk_manager', 'other', 'owner')).toBe(false);
    expect(mayReadProject('risk_manager', 'other', 'owner')).toBe(false);
  });
  test('PMO Admin reads projects but never edits content', () => {
    expect(mayReadProject('pmo_admin', 'other', 'user')).toBe(true);
    expect(mayEditProject('pmo_admin', 'user', 'user')).toBe(false);
  });
  test('Strategy Analyst reads projects but never edits content', () => {
    expect(mayReadProject('strategy_analyst', 'other', 'user')).toBe(true);
    expect(mayEditProject('strategy_analyst', 'user', 'user')).toBe(false);
  });
  test('Super Admin can edit within authorised tenant', () => expect(mayEditProject('super_admin', 'other', 'user')).toBe(true));
});