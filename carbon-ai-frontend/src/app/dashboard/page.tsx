'use client';

import React, { useState, useEffect } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner, { Skeleton } from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { DriverSummary, LeaderboardEntry, HeatmapDataPoint } from '@/types';
import { TrendingUp, TrendingDown, Award, Zap, BarChart3, Users } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from './page.module.css';

export default function DashboardPage() {
    const { driverId } = useDemoContext();
    const [summary, setSummary] = useState<DriverSummary | null>(null);
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [heatmapSnapshot, setHeatmapSnapshot] = useState<HeatmapDataPoint[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadDashboard();
    }, [driverId]);

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError(null);

            const [summaryData, leaderboardData, heatmapData] = await Promise.all([
                apiClient.getDriverSummary(driverId),
                apiClient.getLeaderboard('eco_score'),
                apiClient.getHeatmap('co2'),
            ]);

            setSummary(summaryData);
            setLeaderboard(leaderboardData.leaderboard.slice(0, 5));
            setHeatmapSnapshot(heatmapData.data.slice(0, 10));
        } catch (err) {
            console.error('Dashboard error:', err);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <Skeleton width="300px" height="40px" />
                </div>
                <div className={styles.metricsGrid}>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Card key={i}>
                            <Skeleton width="100px" height="20px" />
                            <div style={{ marginTop: '12px' }}>
                                <Skeleton width="150px" height="32px" />
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (error || !summary) {
        return <ErrorState message={error || 'No data available'} onRetry={loadDashboard} />;
    }

    const carbonSavingTrend = [
        { name: 'Week 1', value: summary.total_carbon_saved * 0.6 },
        { name: 'Week 2', value: summary.total_carbon_saved * 0.75 },
        { name: 'Week 3', value: summary.total_carbon_saved * 0.9 },
        { name: 'Week 4', value: summary.total_carbon_saved },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Executive Dashboard</h1>
                    <p className={styles.subtitle}>
                        Driver #{driverId} • {summary.carbon_dna_cluster} Profile
                    </p>
                </div>
            </div>

            <div className={styles.metricsGrid}>
                <Card gradient>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <BarChart3 size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Total Trips</p>
                            <p className={styles.metricValue}>{summary.total_trips}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Avg Actual CO₂</p>
                            <p className={styles.metricValue}>{summary.avg_actual_co2.toFixed(1)}g</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <TrendingDown size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Avg Predicted CO₂</p>
                            <p className={styles.metricValue}>{summary.avg_predicted_co2.toFixed(1)}g</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <Award size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Avg Eco Score</p>
                            <p className={styles.metricValue}>{summary.avg_eco_score.toFixed(1)}/100</p>
                        </div>
                    </div>
                </Card>

                <Card gradient>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <Zap size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Total Carbon Saved</p>
                            <p className={styles.metricValue}>{summary.total_carbon_saved.toFixed(0)}g</p>
                            <p className={styles.metricSubtext}>
                                ≈ {(summary.total_carbon_saved / 1000).toFixed(2)}kg CO₂
                            </p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className={styles.metricCard}>
                        <div className={styles.metricIcon}>
                            <Users size={24} />
                        </div>
                        <div>
                            <p className={styles.metricLabel}>Carbon DNA</p>
                            <p className={styles.metricValue}>{summary.carbon_dna_cluster}</p>
                        </div>
                    </div>
                </Card>
            </div>

            <div className={styles.chartsGrid}>
                <Card>
                    <h3 className={styles.cardTitle}>Carbon Savings Trend</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={carbonSavingTrend}>
                            <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                            <YAxis stroke="var(--color-text-muted)" />
                            <Tooltip
                                contentStyle={{
                                    background: 'var(--color-surface)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 'var(--radius-md)'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="value"
                                stroke="var(--color-primary)"
                                strokeWidth={3}
                                dot={{ fill: 'var(--color-primary)', r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <h3 className={styles.cardTitle}>Top Drivers Leaderboard</h3>
                    <div className={styles.leaderboard}>
                        {leaderboard.map((entry, idx) => (
                            <div key={entry.driver_id} className={styles.leaderboardEntry}>
                                <div className={styles.leaderboardRank}>
                                    <span className={idx < 3 ? styles.topRank : ''}>#{entry.rank}</span>
                                </div>
                                <div className={styles.leaderboardInfo}>
                                    <span className={styles.leaderboardDriver}>Driver {entry.driver_id}</span>
                                    <span className={styles.leaderboardBadge}>{entry.carbon_dna_cluster}</span>
                                </div>
                                <div className={styles.leaderboardScore}>
                                    {entry.eco_score.toFixed(1)}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <Card>
                <h3 className={styles.cardTitle}>City Emission Snapshot (Top 10 Grids)</h3>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={heatmapSnapshot}>
                        <XAxis
                            dataKey={(item) => `${item.grid_lat.toFixed(1)},${item.grid_lon.toFixed(1)}`}
                            stroke="var(--color-text-muted)"
                            fontSize={12}
                        />
                        <YAxis stroke="var(--color-text-muted)" />
                        <Tooltip
                            contentStyle={{
                                background: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)'
                            }}
                        />
                        <Bar dataKey="avg_co2" fill="var(--color-primary)" radius={[8, 8, 0, 0]}>
                            {heatmapSnapshot.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.avg_co2 > 150 ? 'var(--color-danger)' : 'var(--color-primary)'}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </Card>
        </div>
    );
}
