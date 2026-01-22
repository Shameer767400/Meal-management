import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, UtensilsCrossed, Flag, PlusCircle, Menu } from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <div className="layout" style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
            {/* Sidebar (Desktop) */}
            <aside style={{ 
                width: '250px', 
                background: 'white', 
                borderRight: '1px solid var(--border)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100%',
                zIndex: 50,
                transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
                transition: 'transform 0.3s ease-in-out'
            }} className="desktop-sidebar">
                <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    <UtensilsCrossed /> Hostel Eats
                </div>
                
                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <Link to="/" className={`btn btn-secondary ${isActive('/') ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', border: 'none' }}>
                        <LayoutDashboard size={18} style={{ marginRight: '0.5rem' }} /> Dashboard
                    </Link>

                    {user?.role === 'student' && (
                        <>
                            <Link to="/book-meal" className={`btn btn-secondary ${isActive('/book-meal') ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', border: 'none' }}>
                                <PlusCircle size={18} style={{ marginRight: '0.5rem' }} /> Book Meal
                            </Link>
                            <Link to="/raise-ticket" className={`btn btn-secondary ${isActive('/raise-ticket') ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', border: 'none' }}>
                                <Flag size={18} style={{ marginRight: '0.5rem' }} /> Raise Ticket
                            </Link>
                        </>
                    )}
                </nav>

                <button onClick={handleLogout} className="btn" style={{ marginTop: 'auto', color: 'var(--danger)', justifyContent: 'flex-start' }}>
                    <LogOut size={18} style={{ marginRight: '0.5rem' }} /> Logout
                </button>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, marginLeft: '250px', padding: '2rem', position: 'relative' }} className="main-content">
                {/* Mobile Header */}
                <div className="mobile-header" style={{ display: 'none', marginBottom: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h2 style={{ fontSize: '1.2rem' }}>Hostel Eats</h2>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}><Menu /></button>
                </div>
                {children}
            </main>

            <style>{`
                @media (max-width: 768px) {
                    .desktop-sidebar {
                        transform: ${isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)'};
                    }
                    .main-content {
                        margin-left: 0 !important;
                        padding: 1rem !important;
                    }
                    .mobile-header {
                        display: flex !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Layout;
