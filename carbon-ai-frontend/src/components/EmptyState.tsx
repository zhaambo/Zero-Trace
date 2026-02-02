import React from 'react';
import { Inbox } from 'lucide-react';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    message: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export default function EmptyState({
    icon = <Inbox size={48} />,
    title,
    message,
    action
}: EmptyStateProps) {
    return (
        <div className={styles.container}>
            <div className={styles.iconWrapper}>
                {icon}
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.message}>{message}</p>
            {action && (
                <button onClick={action.onClick} className={styles.actionButton}>
                    {action.label}
                </button>
            )}
        </div>
    );
}
