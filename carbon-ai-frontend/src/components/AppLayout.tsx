'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import DemoControls from '@/components/DemoControls';
import styles from '../app/layout.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className={styles.appContainer}>
            <Sidebar
                isCollapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            <main className={`${styles.mainContent} ${sidebarCollapsed ? styles.mainContentExpanded : ''}`}>
                <div className={styles.demoControlsWrapper}>
                    <DemoControls />
                </div>
                <div className={styles.contentArea}>
                    {children}
                </div>
            </main>
        </div>
    );
}
