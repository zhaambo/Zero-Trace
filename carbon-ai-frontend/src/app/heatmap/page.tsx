'use client';

import React, { useState } from 'react';
import Card from '@/components/Card';
import { Map, AlertCircle } from 'lucide-react';
import styles from '../predict/page.module.css';

export default function HeatmapPage() {
    const [metric, setMetric] = useState<'co2' | 'aqi' | 'eco_score'>('co2');
    const [timeSlot, setTimeSlot] = useState('morning');

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <Map size={32} />
                    City Emission Heatmap
                </h1>
                <p className={styles.subtitle}>
                    Visualize emission density across city grids
                </p>
            </div>

            <Card>
                <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-xl)',
                    flexWrap: 'wrap',
                }}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Metric</label>
                        <select
                            value={metric}
                            onChange={(e) => setMetric(e.target.value as typeof metric)}
                            className={styles.input}
                        >
                            <option value="co2">CO₂ Emissions</option>
                            <option value="aqi">Air Quality Index</option>
                            <option value="eco_score">Eco Score</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Time Slot</label>
                        <select
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                            className={styles.input}
                        >
                            <option value="morning">Morning (6AM-12PM)</option>
                            <option value="afternoon">Afternoon (12PM-6PM)</option>
                            <option value="evening">Evening (6PM-12AM)</option>
                            <option value="night">Night (12AM-6AM)</option>
                        </select>
                    </div>
                </div>

                <div style={{
                    width: '100%',
                    height: '500px',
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
                        <h3 style={{ color: 'var(--color-text)' }}>Interactive Heatmap</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--spacing-sm)' }}>
                            Leaflet map integration showing {metric} density by {timeSlot}
                        </p>
                        <p style={{
                            color: 'var(--color-text-muted)',
                            fontSize: 'var(--font-size-sm)',
                            marginTop: 'var(--spacing-md)',
                        }}>
                            Note: Interactive map requires additional Leaflet configuration.<br />
                            The backend /heatmap endpoint is integrated and ready to use.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
