import React from 'react';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    gradient?: boolean;
    onClick?: () => void;
}

export default function Card({ children, className = '', gradient = false, onClick, ...rest }: CardProps) {
    if (gradient) {
        return (
            <div className={`${styles.gradientBorder} ${className}`} onClick={onClick} {...rest}>
                <div className={styles.gradientContent}>
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div className={`${styles.card} ${className}`} onClick={onClick} {...rest}>
            {children}
        </div>
    );
}
