import { ButtonHTMLAttributes } from 'react';
import styles from './DangerButton.module.scss';

export default function DangerButton({
    className = '',
    disabled,
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={`${styles.button} ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
