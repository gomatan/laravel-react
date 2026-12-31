import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';
import styles from './Welcome.module.scss';
import Toast from '@/Components/Toast';

export default function Welcome({ auth }: PageProps) {
    return (
        <>
            <Toast />
            
            <Head title="アプリ制作研究所" />

            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.headerInner}>
                        <h1 className={styles.logo}>
                            アプリ制作研究所
                        </h1>

                        <nav className={styles.nav}>
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className={styles.primaryButton}
                                >
                                    ダッシュボード
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className={styles.loginButton}
                                    >
                                        ログイン
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className={styles.primaryButton}
                                    >
                                        新規登録
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className={styles.main}>
                    <section className={styles.hero}>
                        <p className={styles.subtitle}>
                            APPLICATION LABORATORY
                        </p>

                        <h2 className={styles.title}>
                            アプリ制作研究所
                        </h2>

                        <p className={styles.description}>
                            アイデアを形にする、アプリ制作の研究室。
                            <br />
                            さまざまなアプリケーションの開発・検証を行う場所です。
                        </p>
                    </section>
                </main>

                <footer className={styles.footer}>
                    &copy; アプリ制作研究所
                </footer>
            </div>
        </>
    );
}
