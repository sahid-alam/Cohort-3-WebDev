import { styles } from './WishListStyles.module'

const Sidebar = () => {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarItem}>
        <h2 style={styles.sidebarItemTitle}>Your Wish List</h2>
        <p style={styles.sidebarItemSubtext}>Default List</p>
      </div>
    </aside>
  )
}

export default Sidebar
