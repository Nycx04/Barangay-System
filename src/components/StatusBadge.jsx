const map = {
  Pending: 'pending', Approved: 'approved', Rejected: 'rejected',
  'Ready for Pickup': 'ready', Completed: 'completed',
  'Under Review': 'review', 'In Progress': 'progress', Resolved: 'approved',
  Active: 'approved', Inactive: 'completed',
  Events: 'review', Programs: 'progress', Emergencies: 'rejected', 'General Notices': 'completed',
}

export default function StatusBadge({ status }) {
  return <span className={`badge ${map[status] || 'completed'}`}>{status}</span>
}
