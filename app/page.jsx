'use client';

import { useState, useEffect } from 'react';
import AuthPage from '@/components/AuthPage';
import DashboardPage from '@/components/DashboardPage';
import EntityOnboarding from '@/components/EntityOnboarding';
import DynamicFormPage from '@/components/DynamicFormPage';

export default function App() {
  const [isClient, setIsClient] = useState(false);
  
  // State
  const [user, setUser] = useState(null); // { username, userCountry }
  const [entities, setEntities] = useState([]); // array of entity objects
  
  const [currentPage, setCurrentPage] = useState('auth'); 
  // 'auth' | 'dashboard' | 'entity-onboarding' | 'dynamic-form'
  
  const [draftEntity, setDraftEntity] = useState(null); // Used between onboarding step 1 and 2

  // Hydration fix & load from localStorage
  useEffect(() => {
    setIsClient(true);
  }, []);

  /* ─────────────────────────────────────────────
     Timer Engine (useEffect)
  ───────────────────────────────────────────── */
  useEffect(() => {
    if (!user || entities.length === 0) return;

    // Check if any entity is "In Progress"
    const inProgressEntities = entities.filter(e => e.status === 'In Progress');
    
    if (inProgressEntities.length > 0) {
      const now = Date.now();
      
      const timer = setInterval(() => {
        setEntities(prev => {
          let hasUpdates = false;
          const updated = prev.map(ent => {
            if (ent.status === 'In Progress' && ent.verificationStartedAt) {
              const elapsed = Date.now() - ent.verificationStartedAt;
              if (elapsed >= 20000) { // 20 seconds
                hasUpdates = true;
                return { ...ent, status: 'Success' };
              }
            }
            return ent;
          });

          if (hasUpdates) {
            localStorage.setItem(`entities_${user.username}`, JSON.stringify(updated));
            return updated;
          }
          return prev;
        });
      }, 1000); // Check every second

      return () => clearInterval(timer);
    }
  }, [entities, user]);

  /* ─────────────────────────────────────────────
     Auth Actions
  ───────────────────────────────────────────── */
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    
    // Load entities for this user
    const savedEntities = localStorage.getItem(`entities_${loggedInUser.username}`);
    if (savedEntities) {
      setEntities(JSON.parse(savedEntities));
    } else {
      setEntities([]);
    }
    
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setEntities([]);
    setCurrentPage('auth');
  };

  /* ─────────────────────────────────────────────
     Entity Persistance
  ───────────────────────────────────────────── */
  const saveEntities = (newEntities) => {
    setEntities(newEntities);
    if (user) {
      localStorage.setItem(`entities_${user.username}`, JSON.stringify(newEntities));
    }
  };

  /* ─────────────────────────────────────────────
     Flow Transitions
  ───────────────────────────────────────────── */
  const handleOnboardingStep1 = (basicInfo) => {
    setDraftEntity({
      entityType: basicInfo.entityType,
      entityName: basicInfo.entityName,
      entityCountry: basicInfo.entityCountry,
    });
    setCurrentPage('dynamic-form');
  };

  const handleDynamicFormSubmit = (formData) => {
    const newEntity = {
      id: `ent-${Date.now()}`,
      entityType: draftEntity.entityType,
      entityName: draftEntity.entityName,
      entityCountry: draftEntity.entityCountry,
      userCountry: user.userCountry, // snapshot of user's country
      status: 'In Progress', // Start timer state immediately
      verificationStartedAt: Date.now(),
      formData: formData, // the collected dynamic fields
    };

    saveEntities([...entities, newEntity]);
    setDraftEntity(null);
    setCurrentPage('dashboard');
  };

  /* ─────────────────────────────────────────────
     Render
  ───────────────────────────────────────────── */
  if (!isClient) return null; // Hydration guard

  return (
    <main className="min-h-screen bg-[#06091a] relative">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-48 -left-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[120px]" />
        <div className="absolute -bottom-48 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full blur-[100px]" />
        <div className="absolute top-2/3 left-10 w-64 h-64 bg-purple-700/6 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10">
        {currentPage === 'auth' && (
          <AuthPage onLogin={handleLogin} />
        )}

        {currentPage === 'dashboard' && user && (
          <DashboardPage
            user={user}
            entities={entities}
            onLogout={handleLogout}
            onNavigateToOnboarding={() => setCurrentPage('entity-onboarding')}
          />
        )}

        {currentPage === 'entity-onboarding' && user && (
          <EntityOnboarding
            user={user}
            onContinue={handleOnboardingStep1}
            onCancel={() => setCurrentPage('dashboard')}
          />
        )}

        {currentPage === 'dynamic-form' && user && draftEntity && (
          <DynamicFormPage
            draftEntity={draftEntity}
            user={user}
            onSubmit={handleDynamicFormSubmit}
            onCancel={() => setCurrentPage('entity-onboarding')}
          />
        )}
      </div>
    </main>
  );
}
