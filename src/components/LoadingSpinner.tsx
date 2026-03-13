import './LoadingSpinner.css'

type LoadingSpinnerProps = React.ComponentProps<'div'>

export function LoadingSpinner({ className, ...props }: LoadingSpinnerProps) {
    return (
        <div className={`pk-spinner${className ? ` ${className}` : ''}`} {...props}>
            <div className="pk-spinner__top" />
            <div className="pk-spinner__bottom" />
            <div className="pk-spinner__divider" />
            <div className="pk-spinner__button" />
        </div>
    )
}
