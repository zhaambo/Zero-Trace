import React from 'react';
import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
    size?: 'small' | 'medium' | 'large';
    fullScreen?: boolean;
}

export default function LoadingSpinner({ size = 'medium', fullScreen = false }: LoadingSpinnerProps) {
    if (fullScreen) {
        return (
            <div className={styles.fullScreenContainer}>
                <div className={`${styles.spinner} ${styles[size]}`}>
                    <div className={styles.bounce1}></div>
                    <div className={styles.bounce2}></div>
                    <div className={styles.bounce3}></div>
                </div>
                <p className={styles.loadingText}>Loading Carbon AI...</p>
            </div>
        );
    }

    return (
        <div className={`${styles.spinner} ${styles[size]}`}>
            <div className={styles.bounce1}></div>
            <div className={styles.bounce2}></div>
            <div className={styles.bounce3}></div>
        </div>
    );
}

// Skeleton loader component
interface SkeletonProps {
    width?: string;
    height?: string;
    className?: string;
}

export function Skeleton({ width = '100%', height = '20px', className = '' }: SkeletonProps) {
    return (
        <div
            className={`${styles.skeleton} ${className}`}
            style={{ width, height }}
        />
    );
}
