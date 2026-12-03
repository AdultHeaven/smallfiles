import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FileContentFooter from '@/components/FileContentFooter';
import FileDetails from './FileDetails';

export const revalidate = 31536000; // Cache permanently (1 year)
export const dynamicParams = true;

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = params;
  if (!id || !id.includes('.')) {
    return {
      title: 'File Not Found - WalkFiles',
    };
  }

  return {
    title: `${id} - WalkFiles CDN Preview`,
    description: `Safe direct link download and preview for ${id}. Stream video/image previews instantly and transfer files securely on WalkFiles.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function FilePage({ params }: PageProps) {
  const { id } = params;

  if (!id || !id.includes('.')) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-app)' }}>
      {/* Header */}
      <Navbar isMinimal={true} />

      <main style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <FileDetails id={id} />
      </main>

      {/* Footer */}
      <FileContentFooter fileName={id} fileId={id} />
    </div>
  );
}
