'use client';

import React from 'react';
import { PageLayout } from '@/components/layout/page-layout';
import { VotreNouveauContenu } from '@/components/sections/votre-nouveau-contenu';

const NouvellePage = () => {
  return (
    <PageLayout activeTab="nouvelle-page">
      <main>
        <VotreNouveauContenu />
      </main>
    </PageLayout>
  );
};

export default NouvellePage;