import type { ReactNode } from 'react';
import styles from './Button.module.css';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outlined';
}

export const Button = ({ children, variant = 'primary', className, ...props }: ButtonProps) => {
    //const buttonClass = clsx(styles.btn, styles[variant], externalClassName);
    return (
        <button className={clsx(styles.btn, styles[variant], className)} {...props}>
            {children}
        </button>
    );
};

// import type { ReactNode } from 'react';
// import styles from './Button.module.css';

// interface ButtonProps {
//     children: ReactNode;
//     variant?: 'primary' | 'secondary' | 'outlined';
//     disabled?: boolean;
//     onClick?: () => void;
//     type?: 'button' | 'submit';
// }

// export const Button = ({ children, variant = 'primary', disabled, onClick, type = 'button' }: ButtonProps) => {
//     const className = `${styles.btn} ${styles[variant]}`;
//     return (
//         <button className={className} disabled={disabled} onClick={onClick} type={type}>
//             {children}
//         </button>
//     );
// };
