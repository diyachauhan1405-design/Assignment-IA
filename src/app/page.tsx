import React from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import DailyShelf from '@/components/DailyShelf';
import CraftStudio from '@/components/CraftStudio';
import WholesaleSection from '@/components/WholesaleSection';
import StorySection from '@/components/StorySection';
import LocationsSection from '@/components/LocationsSection';
import WholesaleModal from '@/components/WholesaleModal';
import CartDrawer from '@/components/CartDrawer';
import Toast from '@/components/Toast';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <DailyShelf />
      <CraftStudio />
      <WholesaleSection />
      <StorySection />
      <LocationsSection />
      <WholesaleModal />
      <CartDrawer />
      <Toast />
      <Footer />
    </main>
  );
}
