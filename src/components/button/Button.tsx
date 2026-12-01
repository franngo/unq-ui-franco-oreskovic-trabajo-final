import React from "react";
import "./Button.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary";
	size?: "small" | "medium" | "full-width";
	className?: string;
}

const Button = ({ variant = "primary", size = "medium", className = "", type = "button", children, ...props }: ButtonProps) => {

	const variantClass = {
		primary: "btn--primary",
		secondary: "btn-secondary",
	}[variant];

    const sizeClass = `btn--${size}`;

	const combinedClasses = ['btn', variantClass, sizeClass, className]
		.filter(Boolean)
		.join(" ");

	return (
		<button type={type} className={combinedClasses} {...props}>
			{children}
		</button>
	);
};

export default Button;