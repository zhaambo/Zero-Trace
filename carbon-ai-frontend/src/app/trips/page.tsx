'use client';

import React, { useState } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { TripComparisonResponse } from '@/types';
import { FileBarChart, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import styles from '../predict/page.module.css';

export default function TripsPage() {
    const { tripId } = useDemoContext();
    const [inputTripId, setInputTripId] = useState(tripId.toString());
    const [result, setResult] = useState<TripComparisonResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    React.useEffect(() => {
        setInputTripId(tripId.toString());
    }, [tripId]);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.getTripComparison(parseInt(inputTripId));
            setResult(response);
        } catch (err) {
            console.error('Trip analysis error:', err);
            setError('Failed to analyze trip');
        } finally {
            setLoading(false);
        }
    };

    const comparisonData = result ? [
        { name: 'Predicted', value: result.predicted_co2_g },
        { name: 'Actual', value: result.actual_co2_g },
    ] : [];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <FileBarChart size={32} />
                    Trip Analysis
                </h1>
                <p className={styles.subtitle}>
                    Compare predicted vs actual emissions for completed trips
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Select Trip</h3>
                    <form onSubmit={handleAnalyze} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Trip ID</label>
                            <input
                                type="number"
                                value={inputTripId}
                                onChange={(e) => setInputTripId(e.target.value)}
                                className={styles.input}
                                required
                                min="1"
                            />
                        </div>

                        <button type="submit" disabled={loading} className={styles.predictButton}>
                            <Search size={16} />
                            {loading ? 'Analyzing...' : 'Analyze Trip'}
                        </button>
                    </form>
                </Card>

                {loading && <LoadingSpinner fullScreen size="large" />}

                {error && <ErrorState message={error} />}

                {result && (
                    <>
                        <Card gradient>
                            <h3 className={styles.cardTitle}>Performance Metrics</h3>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: 'var(--spacing-lg)'
                            }}>
                                <div>
                                    <p className={styles.label}>Eco Score</p>
                                    <p className={styles.co2Value} style={{ fontSize: 'var(--font-size-3xl)' }}>
                                        {result.eco_score.toFixed(1)}
                                        <span className={styles.co2Unit}>/100</span>
                                    </p>
                                </div>
                                <div>
                                    <p className={styles.label}>Carbon Saved</p>
                                    <p className={styles.co2Value} style={{ fontSize: 'var(--font-size-3xl)' }}>
                                        {result.carbon_saved_g.toFixed(0)}
                                        <span className={styles.co2Unit}>g</span>
                                    </p>
                                </div>
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>Predicted vs Actual CO₂</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <BarChart data={comparisonData}>
                                    <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                                    <YAxis stroke="var(--color-text-muted)" label={{ value: 'g CO₂', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip
                                        contentStyle={{
                                            background: 'var(--color-surface)',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: 'var(--radius-md)'
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginTop: 'var(--spacing-lg)',
                                padding: 'var(--spacing-md)',
                                background: result.error_delta_g < 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                borderRadius: 'var(--radius-md)',
                            }}>
                                <span style={{ color: 'var(--color-text-secondary)' }}>Error Delta</span>
                                <strong style={{
                                    color: result.error_delta_g < 0 ? 'var(--color-success)' : 'var(--color-danger)'
                                }}>
                                    {result.error_delta_g > 0 ? '+' : ''}{result.error_delta_g.toFixed(1)}g
                                </strong>
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>Trip Details</h3>
                            <div className={styles.contributorsList}>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Distance</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.trip_inputs.distance_km} km
                                    </div>
                                </div>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Duration</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.trip_inputs.duration_min} minutes
                                    </div>
                                </div>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Average Speed</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.trip_inputs.avg_speed_kmh} km/h
                                    </div>
                                </div>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Traffic Index</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.trip_inputs.traffic_index.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </>
                )}
            </div>
        </div>
    );
}
