import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserForm = () => {
    const [forms, setForms] = useState([]);
    const [selectedForm, setSelectedForm] = useState(null);
    const [formData, setFormData] = useState({});

    // Fetch all available forms from the backend
    useEffect(() => {
        const fetchForms = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/forms');
                setForms(response.data);
            } catch (error) {
                console.error('Error fetching forms:', error);
            }
        };
        fetchForms();
    }, []);

    const handleFormSelect = (e) => {
        const formId = e.target.value;
        const form = forms.find(f => f._id === formId);
        setSelectedForm(form);
        setFormData({}); // Reset form data when a new form is selected
    };

    const handleFieldChange = (label, value) => {
        setFormData({ ...formData, [label]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedForm) return;

        try {
            await axios.post('http://localhost:5000/api/responses', {
                formId: selectedForm._id,
                answers: formData
            });
            alert('Form submitted successfully!');
            setFormData({}); // Clear form
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Failed to submit form. Check console and ensure backend is running.');
        }
    };

    if (forms.length === 0) {
        return <div style={{ padding: '20px', textAlign: 'center' }}>Loading forms or no forms available.</div>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>User Form Submission</h2>

            {/* Form Selection Dropdown */}
            <div style={{ marginBottom: '20px' }}>
                <label htmlFor="form-select" style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Select a Form to Fill:</label>
                <select id="form-select" onChange={handleFormSelect} defaultValue="" style={{ padding: '10px', width: '100%', fontSize: '1em' }}>
                    <option value="" disabled>-- Select a Form --</option>
                    {forms.map(form => (
                        <option key={form._id} value={form._id}>{form.title}</option>
                    ))}
                </select>
            </div>

            {/* Display Selected Form */}
            {selectedForm && (
                <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', backgroundColor: '#fff' }}>
                    <h3>{selectedForm.title}</h3>
                    {selectedForm.fields.map((field, index) => (
                        <div key={index} style={{ marginBottom: '15px' }}>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{field.label}:</label>
                            {field.type === 'text' && (
                                <input
                                    type="text"
                                    value={formData[field.label] || ''}
                                    onChange={(e) => handleFieldChange(field.label, e.target.value)}
                                    required
                                    style={{ padding: '8px', width: '100%' }}
                                />
                            )}
                            {field.type === 'textarea' && (
                                <textarea
                                    value={formData[field.label] || ''}
                                    onChange={(e) => handleFieldChange(field.label, e.target.value)}
                                    required
                                    rows="4"
                                    style={{ padding: '8px', width: '100%' }}
                                />
                            )}
                            {/* Simple implementation for Checkbox and Radio */}
                            {['checkbox', 'radio'].includes(field.type) && (
                                <input
                                    type={field.type}
                                    checked={formData[field.label] || false}
                                    onChange={(e) => handleFieldChange(field.label, e.target.checked)}
                                />
                            )}
                        </div>
                    ))}
                    <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', marginTop: '15px' }}>
                        Submit Response
                    </button>
                </form>
            )}
        </div>
    );
};

export default UserForm;