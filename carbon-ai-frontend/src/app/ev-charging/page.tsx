'use client';

import React, { useState } from 'react';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { EVChargeResponse } from '@/types';
import { Zap, MapPin, Send } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import styles from '../predict/page.module.css';

export default function EVChargingPage() {
    const [latitude, setLatitude] = useState('37.7749');
    const [longitude, setLongitude] = useState('-122.4194');
    const [result, setResult] = useState<EVChargeResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetRecommendation = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.getEVChargeRecommendation({
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
            });

            setResult(response);
        } catch (err) {
            console.error('EV charging error:', err);
            setError('Failed to get charging recommendation');
        } finally {
            setLoading(false);
        }
    };

    const gridData = result ? [
        { name: 'CO₂ Intensity', value: result.grid_co2_intensity },
        { name: 'Renewable %', value: result.renewable_pct },
    ] : [];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    <Zap size={32} />
                    EV Charging Optimization
                </h1>
                <p className={styles.subtitle}>
                    Find the greenest time to charge your electric vehicle
                </p>
            </div>

            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>
                        <MapPin size={20} />
                        Location
                    </h3>
                    <form onSubmit={handleGetRecommendation} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Latitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={latitude}
                                onChange={(e) => setLatitude(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Longitude</label>
                            <input
                                type="number"
                                step="0.0001"
                                value={longitude}
                                onChange={(e) => setLongitude(e.target.value)}
                                className={styles.input}
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading} className={styles.predictButton}>
                            <Send size={16} />
                            {loading ? 'Analyzing...' : 'Get Recommendation'}
                        </button>
                    </form>
                </Card>

                {loading && <LoadingSpinner fullScreen size="large" />}

                {error && <ErrorState message={error} />}

                {result && (
                    <>
                        <Card gradient>
                            <h3 className={styles.cardTitle}>Best Charging Time</h3>
                            <div className={styles.resultCard}>
                                <div className={styles.co2Value} style={{ fontSize: 'var(--font-size-4xl)' }}>
                                    {result.best_time_slot}
                                </div>
                                <p style={{
                                    marginTop: 'var(--spacing-lg)',
                                    color: 'var(--color-text-secondary)',
                                    fontSize: 'var(--font-size-base)',
                                }}>
                                    {result.reason}
                                </p>
                            </div>
                        </Card>

                        <Card>
                            <h3 className={styles.cardTitle}>Grid Metrics</h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={gridData}>
                                    <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                                    <YAxis stroke="var(--color-text-muted)" />
                                    <Tooltip
                                        contentStyle={{
                                            background: 'var(--color-surface)',
                                            border: '1px solid var(--color-border)',
                                            borderRadius: 'var(--radius-md)'
                                        }}
                                    />
                                    <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>

                            <div className={styles.contributorsList} style={{ marginTop: 'var(--spacing-lg)' }}>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Grid CO₂ Intensity</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.grid_co2_intensity.toFixed(2)} g/kWh
                                    </div>
                                </div>
                                <div className={styles.contributorItem}>
                                    <div className={styles.contributorName}>Renewable Energy</div>
                                    <div className={styles.contributorExplanation}>
                                        {result.renewable_pct.toFixed(1)}% of grid mix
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
