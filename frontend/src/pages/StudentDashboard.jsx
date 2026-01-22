import { useAuth } from '../context/AuthContext';
import { Utensils, Flag, CalendarCheck, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Hello, {user?.name.split(' ')[0]}! 👋</h1>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>What would you like to do today?</p>

            <div className="grid grid-2 grid-4">
                <Link to="/book-meal" className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.2s', cursor: 'pointer' }}>
                    <div style={{ background: '#e0e7ff', width: 'fit-content', padding: '0.75rem', borderRadius: '0.5rem', color: 'var(--primary)' }}>
                        <Utensils />
                    </div>
                    <div>
                        <h3>Book a Meal</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Reserve your breakfast, lunch, or dinner.</p>
                    </div>
                </Link>

                <Link to="/raise-ticket" className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ background: '#fce7f3', width: 'fit-content', padding: '0.75rem', borderRadius: '0.5rem', color: 'var(--secondary)' }}>
                        <Flag />
                    </div>
                    <div>
                        <h3>Raise Issue</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Report a problem or maintenance request.</p>
                    </div>
                </Link>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.7 }}>
                    <div style={{ background: '#dcfce7', width: 'fit-content', padding: '0.75rem', borderRadius: '0.5rem', color: '#166534' }}>
                        <CalendarCheck />
                    </div>
                    <div>
                        <h3>Apply Leave</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Going home? Mark your leave here.</p>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.7 }}>
                    <div style={{ background: '#fef9c3', width: 'fit-content', padding: '0.75rem', borderRadius: '0.5rem', color: '#854d0e' }}>
                        <Wallet />
                    </div>
                    <div>
                        <h3>Pay Fees</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Clear your mess dues and hostel fees.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
