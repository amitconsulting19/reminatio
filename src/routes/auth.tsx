import { createFileRoute } from '@tanstack/react-router';
import { SignInForm } from '@/components/SignInForm';
import { pageHead } from '@/lib/page-head';
export const Route = createFileRoute('/auth')({ head: () => pageHead('Workspace sign-in', 'Sign in to your secure Reminatio workspace.'), component: SignInForm });