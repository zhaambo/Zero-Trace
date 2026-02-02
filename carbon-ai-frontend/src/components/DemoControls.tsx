'use client';

import React from 'react';
import { useDemoContext } from './DemoContext';
import { Sparkles, Circle } from 'lucide-react';
import styles from './DemoControls.module.css';

const roles = ['Fleet Manager', 'Driver', 'City Planner'] as const;

export default function DemoControls() {
    const {
        role,
        setRole,
        driverId,
        setDriverId,
        tripId,
        setTripId,
        backendStatus,
        useSampleValues
    } = useDemoContext();

    const handleDriverIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value > 0) {
            setDriverId(value);
        }
    };

    const handleTripIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value > 0) {
            setTripId(value);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Demo Controls</h3>
                <div className={styles.statusBadge}>
                    <Circle
                        size={8}
                        className={backendStatus.status === 'online' ? styles.statusOnline : styles.statusOffline}
                        fill="currentColor"
                    />
                    <span className={styles.statusText}>
                        {backendStatus.status === 'online' ? 'Connected' : 'Offline'}
                    </span>
                    {backendStatus.latency_ms && (
                        <span className={styles.latency}>({backendStatus.latency_ms}ms)</span>
                    )}
                </div>
            </div>

            <div className={styles.controls}>
                <div className={styles.controlGroup}>
                    <label className={styles.label}>Role</label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as typeof roles[number])}
                        className={styles.select}
                    >
                        {roles.map((r) => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.controlGroup}>
                    <label className={styles.label}>Driver ID</label>
                    <input
                        type="number"
                        value={driverId}
                        onChange={handleDriverIdChange}
                        className={styles.input}
                        min="1"
                    />
                </div>

                <div className={styles.controlGroup}>
                    <label className={styles.label}>Trip ID</label>
                    <input
                        type="number"
                        value={tripId}
                        onChange={handleTripIdChange}
                        className={styles.input}
                        min="1"
                    />
                </div>

                <button onClick={useSampleValues} className={styles.sampleButton}>
                    <Sparkles size={16} />
                    Use Sample Values
                </button>
            </div>
        </div>
    );
}
