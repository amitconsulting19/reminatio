import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { mayReadProject, mayEditProject } from './project-permissions';

const tenantInput = z.object({ tenantId: z.string().uuid() });
const projectInput = tenantInput.extend({ id: z.string().uuid() });
export const getWorkspace = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [memberships, tenants, profile] = await Promise.all([
    context.supabase.from('user_roles').select('tenant_id,role').eq('user_id', context.userId),
    context.supabase.from('tenants').select('id,name').order('name'),
    context.supabase.from('profiles').select('display_name').eq('id', context.userId).single(),
  ]);
  if (memberships.error || tenants.error || profile.error) throw new Error('Unable to load your organisation. Please retry.');
  return { userId: context.userId, displayName: profile.data.display_name, memberships: memberships.data, tenants: tenants.data };
});
export const createOrganisation = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ name: z.string().trim().min(1).max(200) }).parse(input))
  .handler(async ({ data, context }) => {
    const result = await context.supabase.rpc('create_organisation', { organisation_name: data.name });
    if (result.error) throw new Error('Unable to create your organisation. Please retry.');
    return result.data;
  });
export const listProjects = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => tenantInput.parse(input)).handler(async ({ data, context }) => {
    const membership = await context.supabase.from('user_roles').select('role').eq('tenant_id', data.tenantId).eq('user_id', context.userId).maybeSingle();
    if (!membership.data) throw new Response('Forbidden', { status: 403 });
    const result = await context.supabase.from('decision_projects').select('*').eq('tenant_id', data.tenantId).order('updated_at', { ascending: false });
    if (result.error) throw new Error('Unable to load projects.');
    return result.data;
  });
export const getProject = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => projectInput.parse(input)).handler(async ({ data, context }) => {
    const membership = await context.supabase.from('user_roles').select('role').eq('tenant_id', data.tenantId).eq('user_id', context.userId).maybeSingle();
    if (!membership.data) throw new Response('Forbidden', { status: 403 });
    const result = await context.supabase.from('decision_projects').select('*').eq('tenant_id', data.tenantId).eq('id', data.id).maybeSingle();
    if (!result.data || !mayReadProject(membership.data.role, result.data.created_by, context.userId)) throw new Response('Forbidden', { status: 403 });
    const audit = await context.supabase.from('audit_log_entries').select('*').eq('tenant_id', data.tenantId).eq('project_id', data.id).order('timestamp', { ascending: false });
    if (audit.error) throw new Error('Unable to load audit history.');
    return { project: result.data, audit: audit.data, canEdit: mayEditProject(membership.data.role, result.data.created_by, context.userId) };
  });
const fields = z.object({ name: z.string().trim().min(1).max(200), description: z.string().max(10000), scope: z.string().max(10000), stakeholders: z.array(z.string().max(200)).max(100), strategy_statement: z.string().max(10000), objective: z.string().max(10000), organisational_values: z.string().max(10000), change_reason: z.string().trim().min(1).max(2000) });
export const saveProject = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => tenantInput.extend({ id: z.string().uuid().optional(), fields }).parse(input))
  .handler(async ({ data, context }) => {
    const membership = await context.supabase.from('user_roles').select('role').eq('tenant_id', data.tenantId).eq('user_id', context.userId).maybeSingle();
    if (!membership.data) throw new Response('Forbidden', { status: 403 });
    if (data.id) {
      const existing = await context.supabase.from('decision_projects').select('created_by').eq('tenant_id', data.tenantId).eq('id', data.id).maybeSingle();
      if (!existing.data || !mayEditProject(membership.data.role, existing.data.created_by, context.userId)) throw new Response('Forbidden', { status: 403 });
      const result = await context.supabase.from('decision_projects').update(data.fields).eq('tenant_id', data.tenantId).eq('id', data.id).select('id').single();
      if (result.error) throw new Error('Project could not be saved. Your changes have not been lost.');
      return result.data.id;
    }
    if (!mayEditProject(membership.data.role, context.userId, context.userId)) throw new Response('Forbidden', { status: 403 });
    const result = await context.supabase.from('decision_projects').insert({ ...data.fields, tenant_id: data.tenantId, created_by: context.userId }).select('id').single();
    if (result.error) throw new Error('Project could not be created. Please retry.');
    return result.data.id;
  });