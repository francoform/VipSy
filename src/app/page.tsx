'use client';

import React from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { EventsPreview } from '@/components/sections/events-preview';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { CTASection } from '@/components/sections/cta-section';
import { PageLayout } from '@/components/layout/page-layout';

const HomePage = () => {
  return (
    <PageLayout activeTab="home">
      <main className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <EventsPreview />
        <TestimonialsSection />
        <CTASection />
      </main>
    </PageLayout>
  );
};

export default HomePage;
