// Shared button component that supports both navigation links and button actions.
const Button = ({ className = "", size = 'default', href, children, ...props }) => {
    const baseClasses = "relative inline-flex overflow-hidden rounded-full font-medium focus:outline-none foucus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"

    // Centralizes size-specific styling so every button variant stays consistent.
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg"
    }

    // Combines the shared styles, selected size, and optional custom classes.
    const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;

    // Render an anchor for navigation while forwarding additional HTML attributes.
    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                <span className="relative flex items-center justify-center gap-2">{children}</span>
            </a>
        )
    }

    // Render a native button for actions such as form submission or click handlers.
    return (
        <button className={classes} {...props}>
            <span className="relative flex items-center justify-center gap-2">{children}</span>
        </button>
    )
}

export default Button