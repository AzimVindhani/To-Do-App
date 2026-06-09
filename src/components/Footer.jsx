export default function Footer({ total, completed, pending }) {
  return (
    <footer className="footer">
      <div className="footer-stats">
        <div className="stat">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat stat-completed">
          <span className="stat-number">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat stat-pending">
          <span className="stat-number">{pending}</span>
          <span className="stat-label">Pending</span>
        </div>
      </div>
    </footer>
  );
}
