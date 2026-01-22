import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, Utensils, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const { api } = useAuth();
    const [stats, setStats] = useState(null);
    const [menus, setMenus] = useState([]);
    
    // Menu Form State
    const [date, setDate] = useState('');
    const [mealType, setMealType] = useState('Lunch');
    const [items, setItems] = useState('');

    const fetchData = async () => {
        try {
            const [analyticsRes, menusRes] = await Promise.all([
                api.get('/analytics'),
                api.get('/menus')
            ]);
            setStats(analyticsRes.data);
            setMenus(menusRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateMenu = async (e) => {
        e.preventDefault();
        try {
            await api.post('/menus', {
                date,
                mealType,
                items: items.split(',').map(i => i.trim()),
                isVegetarian: true
            });
            alert('Menu created');
            setItems('');
            fetchData();
        } catch (error) {
            alert('Failed to create menu');
        }
    };

    const handleDeleteMenu = async (id) => {
        if(window.confirm('Are you sure?')) {
            await api.delete(`/menus/${id}`);
            fetchData();
        }
    };

    if (!stats) return <div>Loading...</div>;

    const chartData = stats.itemStats.map(item => ({
        name: item._id,
        count: item.count
    }));

    return (
        <div className="animate-fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-2 grid-4" style={{ marginBottom: '2rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: '#e0e7ff', borderRadius: '50%', color: 'var(--primary)' }}><Users /></div>
                        <div>
                            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Total Students</p>
                            <h2>{stats.totalUsers}</h2>
                        </div>
                    </div>
                </div>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '50%', color: 'var(--success)' }}><Utensils /></div>
                        <div>
                            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Total Selections</p>
                            <h2>{stats.totalSelections}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-2">
                {/* Analytics Chart */}
                <div className="card" style={{ height: '400px' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Meal Demand Analysis</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="var(--text-light)" fontSize={12} />
                            <YAxis stroke="var(--text-light)" fontSize={12} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Menu Management */}
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Create Menu</h3>
                    <form onSubmit={handleCreateMenu}>
                        <div className="input-group">
                            <label>Date</label>
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <label>Meal Type</label>
                            <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
                                <option>Breakfast</option>
                                <option>Lunch</option>
                                <option>Dinner</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Items (comma separated)</label>
                            <textarea 
                                value={items} 
                                onChange={(e) => setItems(e.target.value)} 
                                placeholder="Rice, Dal, Paneer..."
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Publish Menu</button>
                    </form>
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Active Menus</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>Date</th>
                                <th style={{ padding: '1rem' }}>Meal</th>
                                <th style={{ padding: '1rem' }}>Items</th>
                                <th style={{ padding: '1rem' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {menus.map(menu => (
                                <tr key={menu._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem' }}>{new Date(menu.date).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span className="status-badge status-waiting">{menu.mealType}</span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{menu.items.join(', ')}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <button onClick={() => handleDeleteMenu(menu._id)} style={{ color: 'var(--danger)' }}>
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
