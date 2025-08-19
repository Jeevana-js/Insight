
'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function SelectClassPage() {
    
  useEffect(() => {
    redirect('/login');
  }, []);

  return null;
}
