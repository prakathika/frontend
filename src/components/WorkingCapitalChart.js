import { useMemo } from 'react';

export default function WorkingCapitalChart({ projects = [] }) {
    const chartData = useMemo(() => {
        const days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            days.push({
                dateStr: d.toISOString().split('T')[0],
                label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            });
        }

        const dailyIncome = new Array(7).fill(0);
        const dailyBilled = new Array(7).fill(0);

        projects.forEach(p => {
            const rawDate = p.startDate || p.createdAt;
            if (!rawDate) return;
            const pDate = new Date(rawDate).toISOString().split('T')[0];
            const dayIndex = days.findIndex(d => d.dateStr === pDate);
            if (dayIndex !== -1) {
                dailyIncome[dayIndex] += Number(p.amountReceived || 0);
                dailyBilled[dayIndex] += Number(p.totalAmount || 0);
            }
        });

        const maxVal = Math.max(...dailyIncome, ...dailyBilled, 1000) * 1.3;
        const getY = (val) => 280 - (val / maxVal) * 280;

        const generatePath = (data) => {
            if (data.length === 0) return '';
            let path = `M 0,${getY(data[0])}`;
            for (let i = 1; i < data.length; i++) {
                const xprev = (i - 1) * 115;
                const yprev = getY(data[i - 1]);
                const xcurr = i * 115;
                const ycurr = getY(data[i]);
                path += ` C ${xprev + 55},${yprev} ${xcurr - 55},${ycurr} ${xcurr},${ycurr}`;
            }
            return path;
        };

        return {
            days,
            incomePath: generatePath(dailyIncome),
            billedPath: generatePath(dailyBilled),
            latestIncome: dailyIncome[6],
            points: dailyIncome.map((val, i) => ({ x: i * 115, y: getY(val) }))
        };
    }, [projects]);

    return (
        <div className="card" style={{ flex: 1, padding: '32px', background: 'white', borderRadius: '24px', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
                <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '8px', color: '#1A1D21' }}>Working Capital</h3>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#6B7280', fontWeight: '600' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></div> Income
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#6B7280', fontWeight: '600' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#D6F32E' }}></div> Expenses
                        </div>
                    </div>
                </div>
                <div style={{ position: 'relative' }}>
                    <select style={{
                        appearance: 'none',
                        background: '#F3F5F7',
                        border: 'none',
                        padding: '10px 40px 10px 20px',
                        borderRadius: '14px',
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        color: '#1A1D21',
                        cursor: 'pointer'
                    }}>
                        <option>Last 7 days</option>
                    </select>
                    <div style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </div>
                </div>
            </div>

            <div style={{ height: '320px', width: '100%', position: 'relative', marginTop: '20px' }}>
                {/* Dynamic Tooltip on the latest trend point */}
                <div style={{
                    position: 'absolute',
                    left: `${chartData.points[6].x / 7.1}%`,
                    top: `${chartData.points[6].y - 45}px`,
                    background: 'white',
                    padding: '6px 14px',
                    borderRadius: '10px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    zIndex: 10,
                    border: '1px solid var(--border)',
                    transform: 'translateX(-50%)'
                }}>
                    ${chartData.latestIncome?.toLocaleString()}
                </div>

                <svg viewBox="0 0 710 320" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                    {/* Vertical Grid lines */}
                    {[0, 1, 2, 3, 4, 5, 6].map(i => (
                        <line key={i} x1={i * 115} y1="0" x2={i * 115} y2="280" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
                    ))}

                    {/* X Axis Labels */}
                    {chartData.days.map((d, i) => (
                        <text key={i} x={i * 115} y="315" fill="#9CA3AF" fontSize="11" textAnchor="middle" fontWeight="600">{d.label}</text>
                    ))}

                    {/* Y Axis Labels */}
                    {['10K', '7K', '5K', '3K', 'OK'].map((label, i) => (
                        <text key={i} x="-20" y={i * 70} fill="#9CA3AF" fontSize="11" textAnchor="end" fontWeight="600">{label}</text>
                    ))}

                    {/* Lines */}
                    <path d={chartData.billedPath} fill="none" stroke="#D6F32E" strokeWidth="4" strokeLinecap="round" />
                    <path d={chartData.incomePath} fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />

                    {/* Dynamic Indicator Dot on the most recent point */}
                    <circle cx={chartData.points[6].x} cy={chartData.points[6].y} r="7" fill="#4F46E5" stroke="white" strokeWidth="3" />
                </svg>
            </div>
        </div>
    );
}
