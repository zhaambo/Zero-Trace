'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    TrendingUp,
    Brain,
    Lightbulb,
    Route,
    FileBarChart,
    Map,
    Zap,
    Trophy,
    Leaf,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Carbon Prediction', href: '/predict', icon: TrendingUp },
    { name: 'AI Explainability', href: '/explain', icon: Brain },
    { name: 'Interventions', href: '/interventions', icon: Lightbulb },
    { name: 'Green Routing', href: '/routing', icon: Route },
    { name: 'Trip Analysis', href: '/trips', icon: FileBarChart },
    { name: 'City Heatmap', href: '/heatmap', icon: Map },
    { name: 'EV Charging', href: '/ev-charging', icon: Zap },
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
];

interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className={`${styles.sidebar} ${isCollapsed ? styles.sidebarCollapsed : ''}`}>
            <div className={styles.logo}>
                <div className={styles.logoIcon}>
                    <Leaf size={isCollapsed ? 24 : 32} />
                </div>
                {!isCollapsed && (
                    <div>
                        <h1 className={styles.logoTitle}>Carbon AI</h1>
                        <p className={styles.logoSubtitle}>Emission Intelligence</p>
                    </div>
                )}
            </div>

            <button
                onClick={onToggle}
                className={styles.toggleButton}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                {isCollapsed ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
            </button>

            <nav className={styles.nav}>
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                            title={isCollapsed ? item.name : undefined}
                        >
                            <Icon size={20} />
                            {!isCollapsed && <span>{item.name}</span>}
                        </Link>
                    );
                })}
            </nav>

            {!isCollapsed && (
                <div className={styles.footer}>
                    <p className={styles.footerText}>
                        Powered by AI &amp; Sustainability
                    </p>
                </div>
            )}
        </aside>
    );
}

