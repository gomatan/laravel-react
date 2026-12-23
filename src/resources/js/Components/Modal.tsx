import {
    Dialog,
    DialogPanel,
    Transition,
    TransitionChild,
} from '@headlessui/react';
import { PropsWithChildren } from 'react';
import styles from './Modal.module.scss';

export default function Modal({
    children,
    show = false,
    maxWidth = '2xl',
    closeable = true,
    onClose = () => {},
}: PropsWithChildren<{
    show: boolean;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    closeable?: boolean;
    onClose: CallableFunction;
}>) {
    const close = () => {
        if (closeable) {
            onClose();
        }
    };

    const maxWidthClass = {
        sm: styles.maxWidthSm,
        md: styles.maxWidthMd,
        lg: styles.maxWidthLg,
        xl: styles.maxWidthXl,
        '2xl': styles.maxWidth2xl,
    }[maxWidth];

    return (
        <Transition show={show} leave={styles.duration200}>
            <Dialog
                as="div"
                id="modal"
                className={styles.modal}
                onClose={close}
            >
                <TransitionChild
                    enter={styles.enterEaseOut}
                    enterFrom={styles.opacity0}
                    enterTo={styles.opacity100}
                    leave={styles.leaveEaseIn}
                    leaveFrom={styles.opacity100}
                    leaveTo={styles.opacity0}
                >
                    <div className={styles.overlay} />
                </TransitionChild>

                <TransitionChild
                    enter={styles.enterEaseOut}
                    enterFrom={styles.panelEnterFrom}
                    enterTo={styles.panelEnterTo}
                    leave={styles.leaveEaseIn}
                    leaveFrom={styles.panelLeaveFrom}
                    leaveTo={styles.panelLeaveTo}
                >
                    <DialogPanel
                        className={`${styles.panel} ${maxWidthClass}`}
                    >
                        {children}
                    </DialogPanel>
                </TransitionChild>
            </Dialog>
        </Transition>
    );
}
