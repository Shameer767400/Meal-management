import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Clock, CheckCircle } from 'lucide-react';

const MealBooking = () => {
    const { api } = useAuth();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [menus, setMenus] = useState([]);
    const [mySelections, setMySelections] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Update time every minute
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchSelections = async () => {
            try {
                const { data } = await api.get('/selections/my');
                setMySelections(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchSelections();
    }, []);

    useEffect(() => {
        const fetchMenus = async () => {
            try {
                const { data } = await api.get(`/menus?date=${selectedDate}`);
                setMenus(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchMenus();
    }, [selectedDate]);

    const handleBook = async (menuId, items) => {
        try {
            await api.post('/selections', { menuId, selectedItems: items });
            // Refresh
            const { data } = await api.get('/selections/my');
            setMySelections(data);
            alert('Meal booked successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Booking failed');
        }
    };

    const getStatus = (mealType, menuDate) => {
        const now = currentTime;
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const dateStr = new Date(menuDate).toISOString().split('T')[0];
        const todayStr = new Date().toISOString().split('T')[0];
        
        // Simple logic mirroring backend for UI feedback
        // Note: Real validation happens on backend
        
        // Breakfast: Prev Night 8:00PM - 9:30PM
        if (mealType === 'Breakfast') {
             // Logic simplified for demo: If viewing tomorrow, check current time
             const tomorrow = new Date();
             tomorrow.setDate(tomorrow.getDate() + 1);
             const tomorrowStr = tomorrow.toISOString().split('T')[0];
             
             if (dateStr === tomorrowStr) {
                 if (currentHour === 20 || (currentHour === 21 && currentMinute <= 30)) return 'OPEN';
                 if (currentHour < 20) return 'WAITING';
                 return 'CLOSED';
             }
             return 'CLOSED';
        }

        if (dateStr !== todayStr) return 'WAITING';

        if (mealType === 'Lunch') {
            if (currentHour === 8 || (currentHour === 9 && currentMinute <= 30)) return 'OPEN';
            if (currentHour < 8) return 'WAITING';
            return 'CLOSED';
        }

        if (mealType === 'Dinner') {
            const totalMinutes = currentHour * 60 + currentMinute;
            if (totalMinutes >= 690 && totalMinutes <= 840) return 'OPEN'; // 11:30 - 14:00
            if (totalMinutes < 690) return 'WAITING';
            return 'CLOSED';
        }
        
        return 'CLOSED';
    };

    const isBooked = (menuId) => mySelections.some(s => s.menu._id === menuId);

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Book a Meal</h1>
                <input 
                    type="date" 
                    value={selectedDate} 
                    onChange={(e) => setSelectedDate(e.target.value)}
                    style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
                />
            </div>

            <div className="grid grid-2">
                {menus.map(menu => {
                    const status = getStatus(menu.mealType, menu.date);
                    const booked = isBooked(menu._id);
                    const statusColor = status === 'OPEN' ? 'status-open' : status === 'WAITING' ? 'status-waiting' : 'status-closed';

                    return (
                        <div key={menu._id} className="card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3>{menu.mealType}</h3>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <span className={`status-badge ${statusColor}`}>{status}</span>
                                    {booked && <span className="status-badge status-open">BOOKED</span>}
                                </div>
                            </div>

                            <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
                                {menu.items.map((item, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            {booked ? (
                                <div style={{ textAlign: 'center', padding: '1rem', background: '#f0fdf4', borderRadius: '0.5rem' }}>
                                    <CheckCircle size={48} color="var(--success)" style={{ display: 'block', margin: '0 auto 0.5rem' }} />
                                    <p style={{ fontWeight: '600', color: 'var(--success)' }}>Meal Token Generated</p>
                                </div>
                            ) : (
                                <button 
                                    className="btn btn-primary" 
                                    style={{ width: '100%', opacity: status !== 'OPEN' ? 0.5 : 1 }}
                                    disabled={status !== 'OPEN'}
                                    onClick={() => handleBook(menu._id, menu.items)}
                                >
                                    {status === 'OPEN' ? 'Book Now' : `Booking ${status}`}
                                </button>
                            )}
                        </div>
                    );
                })}
                {menus.length === 0 && <p>No menus available for this date.</p>}
            </div>
        </div>
    );
};

export default MealBooking;
