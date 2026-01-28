import { generateInvoice } from '@/utils/generateInvoice';

export default function ProjectList({ projects, onDelete, onEdit }) {
    const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';
    const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val || 0);

    return (
        <div className="table-section">
            <div className="table-header">
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#1A1D21' }}>Recent Transaction</h3>
                <a href="#" className="view-all">
                    View All
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </a>
            </div>

            {projects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px' }}>
                    <p style={{ color: 'var(--text-light)' }}>No transactions found.</p>
                </div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '40%' }}>NAME/BUSINESS</th>
                            <th>TYPE</th>
                            <th>AMOUNT</th>
                            <th>DATE</th>
                            <th style={{ textAlign: 'right' }}>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map((project) => (
                            <tr key={project._id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                        <div className="transaction-icon">
                                            {project.projectImage ? (
                                                <img src={project.projectImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                                            ) : (
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline>
                                                </svg>
                                            )}
                                        </div>
                                        <div>
                                            <div className="transaction-name">{project.projectName}</div>
                                            <div className="transaction-sub">{project.clientName}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ color: '#9CA3AF', fontSize: '0.95rem', fontWeight: '500' }}>
                                        {project.status === 'Completed' ? 'Revenue' : 'Ongoing'}
                                    </div>
                                </td>
                                <td>
                                    <div className="amount-bold">{formatCurrency(project.totalAmount)}</div>
                                </td>
                                <td>
                                    <div className="date-muted">{formatDate(project.startDate)}</div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                        {project.githubLink && (
                                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" style={{ color: '#1A1D21', display: 'flex', alignItems: 'center' }} title="GitHub Repo">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                                            </a>
                                        )}
                                        <button onClick={() => generateInvoice(project)} style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', color: '#1A1D21' }} title="Invoice">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                        </button>
                                        <button onClick={() => onEdit(project)} style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', color: '#1A1D21' }} title="Edit">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                        </button>
                                        <button onClick={() => onDelete(project._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', color: '#EF4444' }} title="Delete">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
