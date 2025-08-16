//import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Card = ({
  title,
  description,
  image,
  link,
  tags,
  date,
  variant = 'default',
  className = '',
  ...props
}) => {
  const cardVariants = {
    default: 'bg-white border border-dark-100 rounded-xl shadow-sm hover:shadow-md overflow-hidden',
    elevated: 'bg-white rounded-xl shadow-md hover:shadow-lg overflow-hidden',
    flat: 'bg-white border border-dark-200 rounded-lg',
    dark: 'bg-dark-800 text-white rounded-xl shadow-lg',
  };

  const renderContent = () => (
    <>
      {image && (
        <div className="relative aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}
      <div className="p-6">
        {date && (
          <span className="text-sm text-dark-500 mb-2 block">
            {date}
          </span>
        )}
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{title}</h3>
        {description && (
          <p className="text-dark-600 mb-4 line-clamp-3">{description}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      className={`${cardVariants[variant]} ${className} transition-all duration-300`}
      {...props}
    >
      {link ? (
        <Link to={link} className="block h-full">
          {renderContent()}
        </Link>
      ) : (
        renderContent()
      )}
    </motion.div>
  );
};

export default Card;