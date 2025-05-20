export const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
  },
  main: {
    display: 'flex',
    flex: 1,
  },
  sidebar: {
    width: '280px',
    minHeight: '100vh',
    backgroundColor: '#f9fafb', // light gray background
    borderRight: '1px solid #e5e7eb',
    padding: '24px 16px',
    boxShadow: '2px 0 5px rgba(0, 0, 0, 0.02)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },

  sidebarItem: {
    backgroundColor: '#ffffff',
    padding: '16px',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },

  sidebarItemTitle: {
    fontWeight: 600,
    fontSize: '1.125rem',
    color: '#111827',
    marginBottom: '4px',
  },

  sidebarItemSubtext: {
    fontSize: '0.875rem',
    color: '#6b7280',
  },
  content: {
    flex: 1,
    padding: '16px',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
  },
  productCard: {
    border: '1px solid #e5e5e5',
    borderRadius: '4px',
    padding: '16px',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '192px',
    objectFit: 'cover',
    marginBottom: '8px',
  },
  quickViewButton: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    backgroundColor: 'white',
    padding: '8px',
    border: '1px solid #e5e5e5',
    borderRadius: '20%',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    opacity: 1,
    transition: 'opacity 0.3s',
  },
  productName: {
    fontWeight: 'bold',
    marginBottom: '8px',
  },
  productPrice: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px',
  },
  addToCartButton: {
    width: '100%',
    padding: '8px',
    backgroundColor: '#fbbf24',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};
