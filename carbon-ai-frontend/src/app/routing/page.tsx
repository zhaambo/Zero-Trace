'use client';

import React, { useState } from 'react';
import Card from '@/components/Card';
import { Route, AlertCircle } from 'lucide-react';
import styles from '../predict/page.module.css';

export default function RoutingPage() {
    const [startLat, setStartLat] = useState('37.7749');
    const [startLon, setStartLon] = useState('-122.4194');
    const [endLat, setEndLat] = useState('37.8044');
    const [endLon, setEndLon] = useState('-122.2712');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <Route size={32} />
                    Green Routing
                </h1>
                <p className={styles.subtitle}>
                    Compare fastest vs lowest-carbon routes
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Route Parameters</h3>
                    <form className={styles.form}>
                        <h4 style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-text-secondary)',
                            marginBottom: 'var(--spacing-md)',
                        }}>
                            Start Location
                        </h4>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Start Latitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={startLat}
                                onChange={(e) => setStartLat(e.target.value)}
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Start Longitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={startLon}
                                onChange={(e) => setStartLon(e.target.value)}
                                className={styles.input}
                            />
                        </div>

                        <h4 style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-text-secondary)',
                            marginTop: 'var(--spacing-lg)',
                            marginBottom: 'var(--spacing-md)',
                        }}>
                            End Location
                        </h4>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>End Latitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={endLat}
                                onChange={(e) => setEndLat(e.target.value)}
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>End Longitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={endLon}
                                onChange={(e) => setEndLon(e.target.value)}
                                className={styles.input}
                            />
                        </div>
                    </form>
                </Card>

                <Card style={{ gridColumn: 'span 2' }}>
                    <h3 className={styles.cardTitle}>Route Comparison Map</h3>
                    <div style={{
                        width: '100%',
                        height: '400px',
                        background: 'var(--color-bg-secondary)',
                        borderRadius: 'var(--radius-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        gap: 'var(--spacing-lg)',
                        border: '2px dashed var(--color-border)',
                    }}>
                        <AlertCircle size={48} color="var(--color-text-muted)" />
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--color-text)' }}>Interactive Route Map</h3>
                            <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--spacing-sm)' }}>
                                Leaflet map with fastest (blue) and lowest-carbon (green) routes
                            </p>
                            <p style={{
                                color: 'var(--color-text-muted)',
                                fontSize: 'var(--font-size-sm)',
                                marginTop: 'var(--spacing-md)',
                            }}>
                                Note: Interactive map requires additional Leaflet configuration.<br />
                                The backend /routing/compare endpoint is integrated and ready to use.
                            </p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
