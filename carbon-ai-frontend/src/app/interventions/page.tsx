'use client';

import React, { useState } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { InterventionResponse, InterventionRecommendation } from '@/types';
import { Lightbulb, Send, TrendingDown, AlertTriangle } from 'lucide-react';
import styles from '../predict/page.module.css';

export default function InterventionsPage() {
    const { driverId } = useDemoContext();
    const [distance, setDistance] = useState('40');
    const [avgSpeed, setAvgSpeed] = useState('70');
    const [trafficIndex, setTrafficIndex] = useState('0.8');

    const [result, setResult] = useState<InterventionResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetRecommendations = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.getInterventions({
                driver_id: driverId,
                distance_km: parseFloat(distance),
                avg_speed_kmh: parseFloat(avgSpeed),
                traffic_index: parseFloat(trafficIndex),
            });

            setResult(response);
        } catch (err) {
            console.error('Interventions error:', err);
            setError('Failed to get recommendations');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <Lightbulb size={32} />
                    Actionable Interventions
                </h1>
                <p className={styles.subtitle}>
                    Get personalized recommendations to reduce emissions
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Trip Conditions</h3>
                    <form onSubmit={handleGetRecommendations} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Distance (km)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={distance}
                                onChange={(e) => setDistance(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Avg Speed (km/h)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={avgSpeed}
                                onChange={(e) => setAvgSpeed(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Traffic Index (0-1)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                max="1"
                                value={trafficIndex}
                                onChange={(e) => setTrafficIndex(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading} className={styles.predictButton}>
                            <Send size={16} />
                            {loading ? 'Analyzing...' : 'Get Recommendations'}
                        </button>
                    </form>
                </Card>

                {loading && <LoadingSpinner fullScreen size="large" />}

                {error && <ErrorState message={error} />}

                {result && result.recommendations.length > 0 && (
                    result.recommendations.map((intervention, idx) => (
                        <InterventionCard key={idx} intervention={intervention} index={idx} />
                    ))
                )}

                {result && result.recommendations.length === 0 && (
                    <Card>
                        <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                            No interventions needed - you're driving optimally! 🎉
                        </p>
                    </Card>
                )}
            </div>
        </div>
    );
}

function InterventionCard({
    intervention,
    index
}: {
    intervention: InterventionRecommendation;
    index: number;
}) {
    return (
        <Card gradient={index === 0}>
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                <div style={{
                    width: 48,
                    height: 48,
                    background: 'var(--gradient-card)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-primary)',
                    flexShrink: 0,
                }}>
                    {index === 0 ? <Lightbulb size={24} /> : <TrendingDown size={24} />}
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        marginBottom: 'var(--spacing-xs)',
                    }}>
                        <AlertTriangle size={16} color="var(--color-warning)" />
                        <span style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-text-muted)',
                            fontWeight: 600,
                        }}>
                            {intervention.trigger}
                        </span>
                    </div>
                    <h3 style={{
                        fontSize: 'var(--font-size-lg)',
                        fontWeight: '700',
                        margin: 0,
                        color: 'var(--color-text)',
                    }}>
                        {intervention.action}
                    </h3>
                </div>
            </div>

            <p style={{
                fontSize: 'var(--font-size-base)',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--spacing-lg)',
                lineHeight: 1.6,
            }}>
                {intervention.explanation}
            </p>

            <div style={{
                display: 'flex',
                gap: 'var(--spacing-lg)',
                padding: 'var(--spacing-md)',
                background: 'var(--gradient-card)',
                borderRadius: 'var(--radius-md)',
            }}>
                <div>
                    <p style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-muted)',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                    }}>
                        Expected Saving
                    </p>
                    <p style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: '800',
                        color: 'var(--color-success)',
                        margin: 0,
                    }}>
                        {intervention.expected_saving_pct.toFixed(1)}%
                    </p>
                </div>
                <div>
                    <p style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-muted)',
                        margin: '0 0 4px 0',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                    }}>
                        CO₂ Reduction
                    </p>
                    <p style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: '800',
                        color: 'var(--color-success)',
                        margin: 0,
                    }}>
                        {intervention.estimated_co2_saved_g.toFixed(0)}g
                    </p>
                </div>
            </div>
        </Card>
    );
}
