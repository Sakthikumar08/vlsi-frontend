//import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  onClick,
  disabled,
  type = 'button',
  ...props
}) => {
  const baseClasses = 'font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 inline-flex items-center justify-center';

  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-5 py-2.5 text-base',
    large: 'px-6 py-3 text-lg',
  };

  const variantClasses = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm',
    secondary: 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-sm',
    outline: 'border border-dark-300 hover:border-dark-400 text-dark-700 hover:text-dark-900 bg-transparent',
    ghost: 'text-dark-700 hover:text-dark-900 hover:bg-dark-100',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm',
  };

  const disabledClasses = 'opacity-50 cursor-not-allowed';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${
        disabled ? disabledClasses : ''
      } ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className={`mr-2 ${size === 'small' ? 'h-4 w-4' : 'h-5 w-5'}`} />
      )}
      {children}
      {Icon && iconPosition === 'right' && (
        <Icon className={`ml-2 ${size === 'small' ? 'h-4 w-4' : 'h-5 w-5'}`} />
      )}
    </motion.button>
  );
};

export default Button;