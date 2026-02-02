import React from 'react';
import { AlertCircle, WifiOff } from 'lucide-react';
import styles from './ErrorState.module.css';

interface ErrorStateProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
}

export default function ErrorState({
    title = 'Connection Error',
    message = 'Unable to connect to the backend. Please check if the API server is running.',
    onRetry
}: ErrorStateProps) {
    return (
        <div className={styles.container}>
            <div className={styles.iconWrapper}>
                <WifiOff size={48} className={styles.icon} />
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.message}>{message}</p>
            {onRetry && (
                <button onClick={onRetry} className={styles.retryButton}>
                    Try Again
                </button>
            )}
            <div className={styles.hint}>
                <AlertCircle size={16} />
                <span>Make sure the backend is running at http://localhost:8000</span>
            </div>
        </div>
    );
}
