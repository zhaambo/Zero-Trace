'use client';

import React, { useState } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { PredictionResponse } from '@/types';
import { Send, Sparkles, AlertCircle, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from './page.module.css';

export default function PredictPage() {
    const { driverId } = useDemoContext();
    const [distance, setDistance] = useState('25.5');
    const [duration, setDuration] = useState('45');
    const [avgSpeed, setAvgSpeed] = useState('34');
    const [trafficIndex, setTrafficIndex] = useState('0.65');

    const [result, setResult] = useState<PredictionResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handlePredict = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.predictEmission({
                driver_id: driverId,
                distance_km: parseFloat(distance),
                duration_min: parseFloat(duration),
                avg_speed_kmh: parseFloat(avgSpeed),
                traffic_index: parseFloat(trafficIndex),
            });

            setResult(response);
        } catch (err) {
            console.error('Prediction error:', err);
            setError('Failed to predict emission');
        } finally {
            setLoading(false);
        }
    };

    const useSampleValues = () => {
        setDistance('25.5');
        setDuration('45');
        setAvgSpeed('34');
        setTrafficIndex('0.65');
    };

    const contributorsData = result?.top_contributors.map((contrib) => ({
        name: contrib.feature.replace(/_/g, ' '),
        value: Math.abs(contrib.contribution),
        positive: contrib.contribution > 0,
    })) || [];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Carbon Prediction</h1>
                <p className={styles.subtitle}>
                    Predict CO₂ emissions before your trip starts
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Trip Input</h3>
                    <form onSubmit={handlePredict} className={styles.form}>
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

                        <button type="button" onClick={useSampleValues} className={styles.sampleButton}>
                            <Sparkles size={16} />
                            Use Sample Values
                        </button>

                        <button type="submit" disabled={loading} className={styles.predictButton}>
                            <Send size={16} />
                            {loading ? 'Predicting...' : 'Predict Emission'}
                        </button>
                    </form>
                </Card>

                {loading && <LoadingSpinner fullScreen size="large" />}

                {error && <ErrorState message={error} />}

                {result && (
                    <>
                        <Card gradient>
                            <h3 className={styles.cardTitle}>Prediction Result</h3>
                            <div className={styles.resultCard}>
                                <div className={styles.co2Value}>
                                    {result.predicted_co2_g.toFixed(1)}
                                    <span className={styles.co2Unit}>g CO₂</span>
                                </div>
                                <div className={styles.profileBadge}>
                                    <AlertCircle size={16} />
                                    Driver Profile: <strong>{result.driver_profile}</strong>
                                </div>
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>Top Contributing Factors</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={contributorsData} layout="vertical">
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
                                        {contributorsData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.positive ? 'var(--color-danger)' : 'var(--color-success)'}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>

                            <div className={styles.contributorsList}>
                                {result.top_contributors.map((contrib, idx) => (
                                    <div key={idx} className={styles.contributorItem}>
                                        <div className={styles.contributorName}>
                                            {contrib.feature.replace(/_/g, ' ')}
                                        </div>
                                        <div className={styles.contributorExplanation}>
                                            {contrib.explanation}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>
                                <Lightbulb size={20} />
                                Eco Suggestions
                            </h3>
                            <div className={styles.suggestionsList}>
                                {result.eco_suggestions.map((suggestion, idx) => (
                                    <div key={idx} className={styles.suggestionItem}>
                                        <div className={styles.suggestionDot}></div>
                                        <p>{suggestion}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </>
                )}
            </div>
        </div>
    );
}
