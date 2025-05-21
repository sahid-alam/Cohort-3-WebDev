export const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  modal: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    maxWidth: '480px',
    width: '90%',
    padding: '24px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
    position: 'relative',
    color: '#1f2937',
    fontFamily: "'Inter', sans-serif",
    transition: 'all 0.3s ease-in-out',
  },

  closeButton: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#4b5563',
  },

  title: {
    fontSize: '1.625rem',
    fontWeight: 600,
    marginBottom: '1.25rem',
    color: '#111827',
    lineHeight: 1.2,
  },

  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },

  imageContainer: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
  },

  image: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
    borderRadius: '8px',
  },

  details: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },

  price: {
    fontSize: '1.375rem',
    fontWeight: 600,
    color: '#111827',
  },

  description: {
    fontSize: '0.95rem',
    color: '#4b5563',
    lineHeight: 1.5,
  },

  buttonContainer: {
    marginTop: '1.5rem',
    display: 'flex',
    justifyContent: 'center',
  },

  addToCartButton: {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: 'rgb(255, 218, 8)', // Blue-600
    border: 'none',
    borderRadius: '6px',
    fontWeight: 600,
    cursor: 'pointer',
    color: '#00000',
    fontSize: '1rem',
    transition: 'background 0.2s ease-in-out',
  },

  rating: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '0.5rem',
  },

  star: {
    color: '#d1d5db', // Gray-300
    fontSize: '1.25rem',
  },

  starFilled: {
    color: '#f59e0b', // Amber-500
  },

  reviewCount: {
    marginLeft: '0.5rem',
    fontSize: '0.875rem',
    color: '#6b7280', // Gray-500
  },
};
