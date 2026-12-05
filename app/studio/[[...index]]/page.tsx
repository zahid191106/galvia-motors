import type { Metadata } from 'next';
import { Suspense } from 'react';
import { NextStudio } from 'next-sanity/studio';
import { connection } from 'next/server';
import config from '@/sanity.config';

export { viewport } from 'next-sanity/studio';

export const metadata: Metadata = {
  referrer: 'same-origin',
  robots: 'noindex',
};

async function StudioContent() {
  await connection();
  return <NextStudio config={config} />;
}

export default function StudioPage() {
  return (
    <Suspense fallback={null}>
      <StudioContent />
    </Suspense>
  );
}
