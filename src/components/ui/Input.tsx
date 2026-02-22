import { useId, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Input.module.css';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label: string;
    onChange: (value: string) => void;
    error?: string;
}

export const Input = ({ label, onChange, error, className, ...props }: InputProps) => {
    const id = useId();
    return (
        <div className={styles.input__wrapper}>
            <label htmlFor={id} className={styles.label}>
                {label}
            </label>
            <input
                id={id}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
                className={clsx(styles.input, error && styles.error, className)}
                onChange={(e) => onChange(e.target.value)}
                {...props}
            />
            {error && <span className={styles.error__message}>{error}</span>}
        </div>
    );
};

// import styles from './Input.module.css';

// interface InputProps {
//     label: string;
//     value: string;
//     onChange: (value: string) => void;
//     type?: 'text' | 'email' | 'password';
//     error?: string;
//     placeholder?: string;
// }

// export const Input = ({ label, value, onChange, type = 'text', error, placeholder }: InputProps) => {
//     const classNameLabel = `${styles.label}`;
//     return (
//         <div className={styles.input__wrapper}>
//             <label className={classNameLabel}>{label}</label>
//             <input
//                 type={type}
//                 value={value}
//                 onChange={(e) => onChange(e.target.value)}
//                 placeholder={placeholder}
//                 className={`${styles.input} ${error ? `${styles.error__message}` : ``}`}
//             />

//             {error && <span className={styles.error__message}>{error}</span>}
//         </div>
//     );
// };
