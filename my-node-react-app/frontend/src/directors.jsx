import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Directors() {
    const [users, setUsers] = useState([]);
    const [changed, setChanged] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:5000/api/directors')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error('Error fetching users:', err));
    }, []);

    const handleAdd = () => {
        setUsers([
            ...users,
            { name: '', email: '', phone: '', pager: '' }
        ]);
        setChanged(true);
    };

    const handleDelete = (idx) => {
        setUsers(users.filter((_, i) => i !== idx));
        setChanged(true);
    };

    const handleChange = (idx, field, value) => {
        const updated = users.map((u, i) =>
            i === idx ? { ...u, [field]: value } : u
        );
        setUsers(updated);
        setChanged(true);
    };

    const handleSave = () => {
        fetch('http://localhost:5000/api/directors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(users)
        })
            .then(res => {
                if (res.ok) {
                    setChanged(false);
                } else alert('Failed to save users');
            })
            .catch(() => alert('Failed to save users'));
    };

    return (
        <div className="bg-gray-50 p-4 md:p-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Manage Directors</h1>

                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <button onClick={() => navigate('/')} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors">
                            Back to Home
                        </button>
                        <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                            Add Director
                        </button>
                        {changed && (
                            <button onClick={handleSave} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors">
                                Save Changes
                            </button>
                        )}
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pager</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((u, idx) => (
                                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{idx + 1}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                value={u.name}
                                                onChange={e => handleChange(idx, 'name', e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded-md"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                value={u.email}
                                                onChange={e => handleChange(idx, 'email', e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded-md"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                value={u.phone}
                                                onChange={e => handleChange(idx, 'phone', e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded-md"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <input
                                                value={u.pager}
                                                onChange={e => handleChange(idx, 'pager', e.target.value)}
                                                className="w-full p-2 border border-gray-300 rounded-md"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button onClick={() => handleDelete(idx)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors text-xs">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Directors;