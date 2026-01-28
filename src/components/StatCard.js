export default function StatCard({ label, value, isCurrency = false, type = 'light' }) {
    const displayValue = isCurrency
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
        : value;

    const icons = {
        'Total Earnings': (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"></path><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"></path>
            </svg>
        ),
        'Amount Received': (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
        ),
        'Pending Amount': (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
        )
    };

    // Mapping requested labels to the UI display labels
    const displayLabel = label;

    return (
        <div className={`stat-card ${type === 'dark' ? 'dark' : 'light'}`}>
            <div className={`icon-circle ${type === 'dark' ? 'dark' : 'light'}`}>
                {icons[label]}
            </div>
            <div>
                <div style={{ fontSize: '0.85rem', opacity: type === 'dark' ? 0.6 : 0.5, fontWeight: '600', marginBottom: '4px' }}>
                    {displayLabel}
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: '800' }}>
                    {displayValue}
                </div>
            </div>
        </div>
    );
}
