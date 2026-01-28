import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProjectForm({ onProjectAdded, onCancel, editData }) {
    const [formData, setFormData] = useState({
        projectName: '',
        clientName: '',
        githubLink: '',
        status: 'Ongoing',
        totalAmount: '',
        amountReceived: '',
        startDate: '',
        submissionDate: '',
        paymentDate: '',
        paymentMethod: 'Bank Transfer',
        notes: '',
        projectImage: ''
    });

    useEffect(() => {
        if (editData) {
            setFormData({
                ...editData,
                startDate: editData.startDate ? editData.startDate.split('T')[0] : '',
                submissionDate: editData.submissionDate ? editData.submissionDate.split('T')[0] : '',
                paymentDate: editData.paymentDate ? editData.paymentDate.split('T')[0] : ''
            });
        }
    }, [editData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editData) {
                await axios.patch(`http://localhost:5000/api/projects/${editData._id}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/projects', formData);
            }
            onProjectAdded();
        } catch (err) {
            alert('Failed to save record.');
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }} className="animate-fade-in">
            <div className="card" style={{ padding: '40px', borderRadius: '30px', boxShadow: '0 10px 40px rgba(0,0,0,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#1A1D21', marginBottom: '8px' }}>
                            {editData ? '✏️ Edit Project' : '➕ New Entry'}
                        </h2>
                        <p style={{ color: '#9CA3AF', fontWeight: '500' }}>Add new project details to your financial hub.</p>
                    </div>
                    <button onClick={onCancel} style={{ background: '#F3F4F6', border: 'none', padding: '12px 24px', borderRadius: '14px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                        {/* Section 1 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Project Name</label>
                                <input className="input-field" value={formData.projectName} onChange={(e) => setFormData({ ...formData, projectName: e.target.value })} placeholder="e.g. Finance Hub" required />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Client Name</label>
                                <input className="input-field" value={formData.clientName} onChange={(e) => setFormData({ ...formData, clientName: e.target.value })} placeholder="e.g. Acme Corp" required />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>GitHub Repository Link</label>
                                <input className="input-field" value={formData.githubLink} onChange={(e) => setFormData({ ...formData, githubLink: e.target.value })} placeholder="https://github.com/username/repo" />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Status</label>
                                    <select className="input-field" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                        <option>Ongoing</option>
                                        <option>Completed</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Currency</label>
                                    <select className="input-field">
                                        <option>USD ($)</option>
                                        <option>INR (₹)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Total Amount</label>
                                    <input type="number" className="input-field" value={formData.totalAmount} onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })} placeholder="0.00" required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Amount Received</label>
                                    <input type="number" className="input-field" value={formData.amountReceived} onChange={(e) => setFormData({ ...formData, amountReceived: e.target.value })} placeholder="0.00" />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Start Date</label>
                                <input type="date" className="input-field" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Payment Method</label>
                                <select className="input-field" value={formData.paymentMethod} onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}>
                                    <option>Bank Transfer</option>
                                    <option>UPI / GPay</option>
                                    <option>PayPal</option>
                                    <option>Cash</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', color: '#1A1D21' }}>Project Description / Notes</label>
                            <textarea className="input-field" style={{ height: '100px', resize: 'none' }} value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} placeholder="Add any special instructions or terms..." />
                        </div>
                    </div>

                    <div style={{ marginTop: '40px' }}>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '20px', fontSize: '1.2rem', background: '#1A1D21', color: 'var(--primary)', borderRadius: '18px' }}>
                            {editData ? 'Update Project Details' : 'Confirm and Add to Dashboard'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
