import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import Toast from '@/Components/Toast';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import styles from './AuthenticatedLayout.module.scss';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <>
            <Toast />
            <div className={styles.container}>
                <nav className={styles.nav}>
                    <div className={styles.wrapper}>
                        <div className={styles.navContent}>
                            <div className={styles.leftSection}>
                                <div className={styles.logoWrapper}>
                                    <Link href="/">
                                        <ApplicationLogo className={styles.logo} />
                                    </Link>
                                </div>

                                <div className={styles.desktopNav}>
                                        <NavLink
                                            href={route('dashboard')}
                                            active={route().current('dashboard')}
                                        >
                                            Dashboard
                                        </NavLink>
                            </div>
                            </div>

                            <div className={styles.desktopUserMenu}>
                                    <div className={styles.dropdownWrapper}>
                                        <Dropdown>
                                            <Dropdown.Trigger>
                                                <span className={styles.dropdownTrigger}>
                                                    <button
                                                        type="button"
                                                        className={styles.userButton}
                                                    >
                                                        {user.name}

                                                <svg
                                                    className={styles.dropdownIcon}
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                    </button>
                                                </span>
                                            </Dropdown.Trigger>

                                            <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                        >
                                                    Profile
                                                </Dropdown.Link>

                                                <Dropdown.Link
                                                    href={route('logout')}
                                                    method="post"
                                                    as="button"
                                                >
                                                    Log Out
                                                </Dropdown.Link>
                                            </Dropdown.Content>
                                        </Dropdown>
                                    </div>
                            </div>

                            <div className={styles.mobileMenuButton}>
                                <button
                                    onClick={() =>
                                        setShowingNavigationDropdown(
                                            (previousState) => !previousState,
                                        )
                                    }
                                    className={styles.menuButton}
                                >
                                    <svg
                                        className={styles.menuIcon}
                                        stroke="currentColor"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            className={
                                                !showingNavigationDropdown
                                                    ? styles.visible
                                                    : styles.hidden
                                            }
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />

                                        <path
                                            className={
                                                showingNavigationDropdown
                                                    ? styles.visible
                                                    : styles.hidden
                                            }
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div
                        className={`${styles.mobileNav} ${
                            showingNavigationDropdown
                                ? styles.mobileNavOpen
                                : styles.mobileNavClosed
                        }`}
                    >
                        <div className={styles.mobileNavLinks}>
                                <ResponsiveNavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                >
                                    Dashboard
                                </ResponsiveNavLink>
                        </div>

                        <div className={styles.mobileUserMenu}>
                                    <div className={styles.mobileUserInfo}>
                                        <div className={styles.userName}>
                                            {user.name}
                                        </div>

                                        <div className={styles.userEmail}>
                                            {user.email}
                                        </div>
                                    </div>

                                    <div className={styles.mobileUserLinks}>
                                        <ResponsiveNavLink href={route('profile.edit')}>
                                            Profile
                                        </ResponsiveNavLink>

                                        <ResponsiveNavLink
                                            method="post"
                                            href={route('logout')}
                                            as="button"
                                        >
                                            Log Out
                                        </ResponsiveNavLink>
                                    </div>
                        </div>
                    </div>
                </nav>

                {header && (
                    <header className={styles.header}>
                        <div className={styles.headerContent}>
                            {header}
                        </div>
                    </header>
                )}

                <main>{children}</main>
            </div>
        </>
    );
}
