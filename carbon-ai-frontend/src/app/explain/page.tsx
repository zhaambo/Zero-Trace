'use client';

import React, { useState } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { ExplainabilityResponse } from '@/types';
import { Brain, Send, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from '../predict/page.module.css';

export default function ExplainPage() {
    const { driverId } = useDemoContext();
    const [distance, setDistance] = useState('30');
    const [duration, setDuration] = useState('50');
    const [avgSpeed, setAvgSpeed] = useState('36');
    const [trafficIndex, setTrafficIndex] = useState('0.7');

    const [result, setResult] = useState<ExplainabilityResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleExplain = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.explainPrediction({
                driver_id: driverId,
                distance_km: parseFloat(distance),
                duration_min: parseFloat(duration),
                avg_speed_kmh: parseFloat(avgSpeed),
                traffic_index: parseFloat(trafficIndex),
            });

            setResult(response);
        } catch (err) {
            console.error('Explanation error:', err);
            setError('Failed to generate explanation');
        } finally {
            setLoading(false);
        }
    };

    const shapData = result?.top_features.map((feature) => ({
        name: feature.feature.replace(/_/g, ' '),
        value: feature.shap_value,
    })) || [];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <Brain size={32} />
                    AI Explainability
                </h1>
                <p className={styles.subtitle}>
                    Understand how AI makes predictions with SHAP analysis
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Trip Parameters</h3>
                    <form onSubmit={handleExplain} className={styles.form}>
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
                            <label className={styles.label}>Duration (min)</label>
                            <input
                                type="number"
                                step="1"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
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
                            <Sparkles size={16} />
                            {loading ? 'Analyzing...' : 'Explain Prediction'}
                        </button>
                    </form>
                </Card>

                {loading && <LoadingSpinner fullScreen size="large" />}

                {error && <ErrorState message={error} />}

                {result && (
                    <>
                        <Card gradient>
                            <h3 className={styles.cardTitle}>Predicted Emission</h3>
                            <div className={styles.resultCard}>
                                <div className={styles.co2Value}>
                                    {result.predicted_co2_g.toFixed(1)}
                                    <span className={styles.co2Unit}>g CO₂</span>
                                </div>
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>SHAP Feature Contributions</h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={shapData} layout="vertical">
                                    <XAxis type="number" stroke="var(--color-text-muted)" />
                                    <YAxis
                                        type="category"
                                        dataKey="name"
                                        stroke="var(--color-text-muted)"
                                        width={120}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            background: 'var(--color-surface)',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: 'var(--radius-md)'
                                        }}
                                    />
                                    <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                                        {shapData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.value > 0 ? 'var(--color-danger)' : 'var(--color-success)'}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>

                            <div className={styles.contributorsList}>
                                <h4 style={{ marginTop: 'var(--spacing-lg)' }}>Top Influencing Factors</h4>
                                {result.top_features.slice(0, 3).map((feature, idx) => (
                                    <div key={idx} className={styles.contributorItem}>
                                        <div className={styles.contributorName}>
                                            {feature.feature.replace(/_/g, ' ')}
                                        </div>
                                        <div className={styles.contributorExplanation}>
                                            SHAP value: {feature.shap_value.toFixed(3)} — {feature.explanation}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>Plain-English Explanation</h3>
                            <p style={{
                                fontSize: 'var(--font-size-base)',
                                lineHeight: 1.8,
                                color: 'var(--color-text-secondary)'
                            }}>
                                {result.plain_explanation}
                            </p>
                        </Card>
                    </>
                )}
            </div>
        </div>
    );
}
