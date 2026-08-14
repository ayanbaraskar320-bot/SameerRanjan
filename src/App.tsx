import React, { useState } from 'react';
import type { TabType, ToastNotification } from './frontend/types';
import { C } from './frontend/styles/design-tokens';
import Navbar from './frontend/components/Navbar';
import Footer from './frontend/components/Footer';
import Toast from './frontend/components/Toast';

import HomeView from './frontend/views/HomeView';
import BooksView from './frontend/views/BooksView';
import MediaView from './frontend/views/MediaView';
import IPsView from './frontend/views/IPsView';
import ResearchView from './frontend/views/ResearchView';
import FirmsView from './frontend/views/FirmsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({
      id: `toast-${Date.now()}`,
      type,
      message,
    });
  };

  const handleContactClick = () => {
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById('contact-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('contact-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{
        backgroundColor: C.bg,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      {/* Sticky Navigation Bar with all 6 tabs */}
      <Navbar
        activeTab={activeTab}
        onTabChange={(tab: TabType) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onContactClick={handleContactClick}
      />

      {/* Main Dynamic View Area */}
      <main style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <HomeView
            onTabChange={(tab: TabType) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onShowToast={showToast}
          />
        )}
        {activeTab === 'books' && <BooksView onShowToast={showToast} />}
        {activeTab === 'media' && <MediaView onShowToast={showToast} />}
        {activeTab === 'ips' && <IPsView onShowToast={showToast} />}
        {activeTab === 'research' && <ResearchView onShowToast={showToast} />}
        {activeTab === 'firms' && <FirmsView onShowToast={showToast} />}
      </main>

      {/* Brand Footer with Navigation Hook */}
      <Footer
        onTabChange={(tab: TabType) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onContactClick={handleContactClick}
      />

      {/* Floating Action Feedback Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
