import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import StatCard from '@/components/StatCard';
import ProjectForm from '@/components/ProjectForm';
import ProjectList from '@/components/ProjectList';
import Sidebar from '@/components/Sidebar';
import WorkingCapitalChart from '@/components/WorkingCapitalChart';

export default function Home() {
    const router = useRouter();
    const [currentView, setCurrentView] = useState('dashboard');
    const [stats, setStats] = useState({ totalEarned: 0, totalPending: 0, completedProjects: 0 });
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editProjectData, setEditProjectData] = useState(null);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('username');
            if (!token) {
                router.push('/login');
            } else {
                setUserName(storedUser || 'Prakathika');
                fetchData();
            }
        }
    }, []);

    const fetchData = async () => {
        try {
            const statsRes = await axios.get('http://localhost:5000/api/projects/stats');
            const projectsRes = await axios.get('http://localhost:5000/api/projects');
            setStats(statsRes.data);
            setProjects(projectsRes.data);
        } catch (err) {
            console.error("Failed to fetch data", err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        router.push('/login');
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this record?')) {
            try {
                await axios.delete(`http://localhost:5000/api/projects/${id}`);
                fetchData();
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    const handleEdit = (project) => {
        setEditProjectData(project);
        setCurrentView('add');
    };

    const renderContent = () => {
        if (currentView === 'dashboard') {
            return (
                <div className="content-inner">
                    <div style={{ padding: '10px 0 30px' }}>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#1A1D21', letterSpacing: '-0.5px' }}>Dashboard</h1>
                    </div>

                    <div className="stats-grid">
                        <StatCard label="Total Earnings" value={stats.totalEarned + stats.totalPending} isCurrency={true} type="dark" />
                        <StatCard label="Amount Received" value={stats.totalEarned} isCurrency={true} type="light" />
                        <StatCard label="Pending Amount" value={stats.totalPending} isCurrency={true} type="light" />
                    </div>

                    <div style={{ marginBottom: '32px' }}>
                        <WorkingCapitalChart projects={projects} />
                    </div>

                    <ProjectList projects={projects.slice(0, 5)} onDelete={handleDelete} onEdit={handleEdit} />
                </div>
            );
        } else if (currentView === 'projects') {
            return (
                <div className="content-inner">
                    <div style={{ padding: '10px 0 30px' }}>
                        <h1 style={{ fontSize: '1.8rem', fontWeight: '900' }}>Transactions History</h1>
                    </div>
                    <ProjectList projects={projects} onDelete={handleDelete} onEdit={handleEdit} />
                </div>
            );
        } else if (currentView === 'add') {
            return (
                <div className="content-inner">
                    <ProjectForm
                        editData={editProjectData}
                        onProjectAdded={() => { fetchData(); setCurrentView('dashboard'); setEditProjectData(null); }}
                        onCancel={() => { setEditProjectData(null); setCurrentView('dashboard'); }}
                    />
                </div>
            );
        } else if (currentView === 'help') {
            return (
                <div className="content-inner">
                    <div style={{ maxWidth: '800px', margin: '40px auto' }}>
                        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                            <h1 style={{ fontSize: '3rem', fontWeight: '900', color: '#1A1D21', marginBottom: '20px' }}>Quick Support Center</h1>
                            <p style={{ color: '#9CA3AF', fontSize: '1.1rem', fontWeight: '500' }}>Master your financial workflow with these professional tips.</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
                            <div className="card" style={{ padding: '30px', borderRadius: '24px', border: 'none', background: '#1A1D21', color: 'white' }}>
                                <div style={{ background: 'var(--primary)', color: '#000', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', marginBottom: '20px' }}>1</div>
                                <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Real-time Syncing</h3>
                                <p style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: '1.6' }}>Every 'New Entry' you add is instantly calculated into your dashboard earnings and chart projections.</p>
                            </div>
                            <div className="card" style={{ padding: '30px', borderRadius: '24px', border: '1px solid #E5E7EB' }}>
                                <div style={{ background: '#F3F4F6', color: '#000', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', marginBottom: '20px' }}>2</div>
                                <h3>Invoice Export</h3>
                                <p style={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: '1.6' }}>Visit the Transactions tab to download professional PDF reports for any of your project entries.</p>
                            </div>
                        </div>

                        <div className="card" style={{ padding: '40px', borderRadius: '24px', background: '#F9FAFB' }}>
                            <h2 style={{ marginBottom: '25px', fontWeight: '900' }}>Frequently Asked Questions</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ padding: '20px', background: 'white', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                                    <h4 style={{ marginBottom: '8px' }}>How do I track pending payments?</h4>
                                    <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>The 'Pending Amount' stat card automatically subtracts 'Received' from the 'Total' for every project.</p>
                                </div>
                                <div style={{ padding: '20px', background: 'white', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
                                    <h4 style={{ marginBottom: '8px' }}>Can I modify an existing record?</h4>
                                    <p style={{ color: '#6B7280', fontSize: '0.9rem' }}>Yes! Click the pencil (edit) icon in any list to update the financial or project details.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    };

    if (loading) return null;

    return (
        <div className="app-layout">
            <Sidebar currentView={currentView} setView={setCurrentView} onLogout={handleLogout} />
            <main className="main-content">
                <nav className="top-navbar">
                    <div style={{ display: 'none' }}>Empty Left</div>

                    <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginLeft: 'auto' }}>
                        <div style={{ color: '#9CA3AF', cursor: 'pointer' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        </div>
                        <div style={{ color: '#9CA3AF', cursor: 'pointer', position: 'relative' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                            <div style={{ position: 'absolute', top: '1px', right: '1px', width: '6px', height: '6px', background: '#EF4444', borderRadius: '50%', border: '1.5px solid white' }}></div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', background: 'white', padding: '6px 14px', borderRadius: '14px', border: '1px solid #F3F4F6' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#1A1D21', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: '900', fontSize: '1rem' }}>
                                {userName.charAt(0)}
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1A1D21' }}>{userName}</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </div>
                    </div>
                </nav>

                {renderContent()}
            </main>
        </div>
    );
}
