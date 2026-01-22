import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UploadCloud, AlertCircle } from 'lucide-react';

const RaiseTicket = () => {
    const { api } = useAuth();
    const [category, setCategory] = useState('Maintenance');
    const [urgency, setUrgency] = useState('Basic');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Mock image upload handling - in real app would upload to S3/Cloudinary first
            const imageUrl = image ? URL.createObjectURL(image) : null;
            
            await api.post('/tickets', {
                category,
                urgency,
                description,
                imageUrl // sending local blob URL for demo purpose (would be real URL in prod)
            });
            
            alert('Ticket raised successfully!');
            setDescription('');
            setImage(null);
        } catch (error) {
            alert('Failed to raise ticket');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem' }}>Raise an Issue</h1>

            <form onSubmit={handleSubmit} className="card">
                <div className="grid grid-2">
                    <div className="input-group">
                        <label>Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option>Maintenance</option>
                            <option>Food</option>
                            <option>Hygiene</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Urgency</label>
                        <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                            <option>Basic</option>
                            <option>Medium</option>
                            <option>Critical</option>
                        </select>
                    </div>
                </div>

                <div className="input-group">
                    <label>Description</label>
                    <textarea 
                        rows="4" 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        placeholder="Describe the issue in detail..."
                        required
                    ></textarea>
                </div>

                <div className="input-group">
                    <label>Upload Image (Optional)</label>
                    <div 
                        style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius)', padding: '2rem', textAlign: 'center', cursor: 'pointer', background: '#f8fafc' }}
                        onClick={() => document.getElementById('file-upload').click()}
                    >
                        <input 
                            id="file-upload" 
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }} 
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                        <UploadCloud style={{ margin: '0 auto 0.5rem', color: 'var(--text-light)' }} />
                        <p style={{ color: 'var(--text-light)' }}>{image ? image.name : 'Click to upload photo'}</p>
                    </div>
                </div>

                {urgency === 'Critical' && (
                    <div style={{ display: 'flex', gap: '0.5rem', padding: '1rem', background: '#fee2e2', borderRadius: '0.5rem', color: '#991b1b', marginBottom: '1.5rem' }}>
                        <AlertCircle />
                        <p style={{ fontSize: '0.9rem' }}>Critical issues are flagged immediately to the warden.</p>
                    </div>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Ticket'}
                </button>
            </form>
        </div>
    );
};

export default RaiseTicket;
