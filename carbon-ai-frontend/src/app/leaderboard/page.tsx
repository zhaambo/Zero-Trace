'use client';

import React, { useState } from 'react';
import { useDemoContext } from '@/components/DemoContext';
import { apiClient } from '@/lib/api-client';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import type { LeaderboardEntry } from '@/types';
import { Trophy, Award, Leaf, TrendingUp } from 'lucide-react';
import styles from './page.module.css';

export default function LeaderboardPage() {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [sortBy, setSortBy] = useState<'eco_score' | 'carbon_saved' | 'low_emission'>('eco_score');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    React.useEffect(() => {
        loadLeaderboard();
    }, [sortBy]);

    const loadLeaderboard = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.getLeaderboard(sortBy);
            setLeaderboard(response.leaderboard);
        } catch (err) {
            console.error('Leaderboard error:', err);
            setError('Failed to load leaderboard');
        } finally {
            setLoading(false);
        }
    };

    if (loading && leaderboard.length === 0) {
        return <LoadingSpinner fullScreen size="large" />;
    }

    if (error) {
        return <ErrorState message={error} onRetry={loadLeaderboard} />;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>
                        <Trophy size={32} />
                        Driver Leaderboard
                    </h1>
                    <p className={styles.subtitle}>
                        Gamification and rankings based on eco-performance
                    </p>
                </div>

                <div className={styles.sortControls}>
                    <label className={styles.sortLabel}>Sort by:</label>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                        className={styles.sortSelect}
                    >
                        <option value="eco_score">Eco Score</option>
                        <option value="carbon_saved">Carbon Saved</option>
                        <option value="low_emission">Lowest Emissions</option>
                    </select>
                </div>
            </div>

            <div className={styles.leaderboardGrid}>
                {leaderboard.map((entry, idx) => (
                    <Card key={entry.driver_id} gradient={idx < 3}>
                        <div className={styles.entryCard}>
                            <div className={styles.rankBadge}>
                                {idx < 3 ? (
                                    <Trophy
                                        size={32}
                                        fill={
                                            idx === 0 ? '#FFD700' :
                                                idx === 1 ? '#C0C0C0' :
                                                    '#CD7F32'
                                        }
                                        color={
                                            idx === 0 ? '#FFD700' :
                                                idx === 1 ? '#C0C0C0' :
                                                    '#CD7F32'
                                        }
                                    />
                                ) : (
                                    <span className={styles.rank}>#{entry.rank}</span>
                                )}
                            </div>

                            <div className={styles.driverInfo}>
                                <h3 className={styles.driverName}>Driver #{entry.driver_id}</h3>
                                <div className={styles.profileBadge}>
                                    <Leaf size={14} />
                                    {entry.carbon_dna_cluster}
                                </div>
                            </div>

                            <div className={styles.metrics}>
                                <div className={styles.metric}>
                                    <Award size={16} />
                                    <div>
                                        <p className={styles.metricLabel}>Eco Score</p>
                                        <p className={styles.metricValue}>{entry.eco_score.toFixed(1)}</p>
                                    </div>
                                </div>

                                <div className={styles.metric}>
                                    <TrendingUp size={16} />
                                    <div>
                                        <p className={styles.metricLabel}>Carbon Saved</p>
                                        <p className={styles.metricValue}>{entry.carbon_saved_g.toFixed(0)}g</p>
                                    </div>
                                </div>

                                <div className={styles.metric}>
                                    <Leaf size={16} />
                                    <div>
                                        <p className={styles.metricLabel}>Avg CO₂</p>
                                        <p className={styles.metricValue}>{entry.avg_co2_g.toFixed(1)}g</p>
                                    </div>
                                </div>

                                <div className={styles.metric}>
                                    <div style={{ width: 16 }}></div>
                                    <div>
                                        <p className={styles.metricLabel}>Total Trips</p>
                                        <p className={styles.metricValue}>{entry.total_trips}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
