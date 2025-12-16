import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ViewResponses = () => {
    const [forms, setForms] = useState([]);
    const [responses, setResponses] = useState([]);
    const [selectedFormId, setSelectedFormId] = useState(null);

    // Fetch all forms on component load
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

    // Fetch responses when a form is selected
    const fetchResponses = async (formId) => {
        try {
            // Note: The backend is set up to return ALL responses. 
            // In a real app, we would filter by formId in the backend, but for this assignment, we filter here.
            const allResponses = await axios.get('http://localhost:5000/api/responses');
            const filteredResponses = allResponses.data.filter(res => res.formId === formId);
            setResponses(filteredResponses);
            setSelectedFormId(formId);
        } catch (error) {
            console.error('Error fetching responses:', error);
        }
    };

    const handleFormSelect = (e) => {
        const formId = e.target.value;
        if (formId) {
            fetchResponses(formId);
        } else {
            setResponses([]);
            setSelectedFormId(null);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2>View Form Responses</h2>

            {/* Form Selection Dropdown */}
            <div style={{ marginBottom: '20px' }}>
                <label htmlFor="response-form-select" style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Select a Form to View Responses:</label>
                <select id="response-form-select" onChange={handleFormSelect} defaultValue="" style={{ padding: '10px', width: '100%', fontSize: '1em' }}>
                    <option value="" disabled>-- Select a Form --</option>
                    {forms.map(form => (
                        <option key={form._id} value={form._id}>{form.title}</option>
                    ))}
                </select>
            </div>

            {selectedFormId && (
                <div>
                    <h3>Responses for: {forms.find(f => f._id === selectedFormId)?.title}</h3>
                    {responses.length === 0 ? (
                        <p>No responses submitted for this form yet.</p>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f2f2f2' }}>
                                    <th style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>#</th>
                                    {/* Dynamically get column headers from the first response's answers object keys */}
                                    {Object.keys(responses[0].answers).map(key => (
                                        <th key={key} style={{ border: '1px solid #ddd', padding: '10px', textAlign: 'left' }}>{key}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {responses.map((response, index) => (
                                    <tr key={response._id}>
                                        <td style={{ border: '1px solid #ddd', padding: '10px' }}>{index + 1}</td>
                                        {/* Display values for each column */}
                                        {Object.keys(response.answers).map(key => (
                                            <td key={key} style={{ border: '1px solid #ddd', padding: '10px' }}>
                                                {typeof response.answers[key] === 'boolean'
                                                    ? (response.answers[key] ? 'Yes' : 'No')
                                                    : response.answers[key]}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
};

export default ViewResponses;