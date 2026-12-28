import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { PageProps } from '@/types';
import styles from './Toast.module.scss';

export default function Toast() {
    const { flash } = usePage<PageProps>().props;

    const [visible, setVisible] = useState(false);
    const [show, setShow] = useState(false);

    const message = flash.success ?? flash.error ?? flash.warning ?? flash.info;

    const getToastType = () => {
        switch (true) {
            case !!flash.success:
                return 'success';
            case !!flash.error:
                return 'error';
            case !!flash.warning:
                return 'warning';
            default:
                return 'info';
        }
    };

    const type = getToastType();

    useEffect(() => {
        if (!message) {
            setVisible(false);
            return;
        }

        setVisible(true);

        // 表示アニメーション
        requestAnimationFrame(() => setShow(true));

        const timer = setTimeout(() => {
            setShow(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [flash]);

    // アニメーション終了後にDOMを削除
    useEffect(() => {
        if (!visible || show) return;

        const timer = setTimeout(() => {
            setVisible(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [show, visible]);

    if (!visible) return null;

    return (
        <div
            className={`${styles.toast} ${styles[type]} ${show ? styles.show : ''}`}
            role="status"
        >
            <span>{message}</span>

            <button
                type="button"
                onClick={() => setShow(false)}
                aria-label="通知を閉じる"
            >
                ✕
            </button>
        </div>
    );
}
