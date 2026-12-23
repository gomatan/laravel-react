import { ButtonHTMLAttributes } from 'react';
import styles from './PrimaryButton.module.scss';

export default function PrimaryButton({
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
