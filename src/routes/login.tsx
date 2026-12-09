import { createFileRoute } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { SignInForm } from '@/components/SignInForm';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/login')({ head: () => pageHead('Sign in', 'Secure access to your organisation’s decision projects.'), component: SignInForm });
export function Label({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-g700">{children}</label>;
}
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return <p id={id} className="mt-1.5 text-sm text-r400">{children}</p>;
}