'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function StartPackingLink() {
  const { authenticated } = useAuth();
  return <Link href={authenticated ? '/dashboard/lists/new' : '/signup'} className="btn primary">Create your first list <ArrowRight size={16} /></Link>;
}
