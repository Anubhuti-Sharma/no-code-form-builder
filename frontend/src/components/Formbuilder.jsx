import React, { useState } from 'react';
import axios from 'axios';

const FormBuilder = () => {
    const [title, setTitle] = useState('');
    const [fields, setFields] = useState([]);
    const [newFieldType, setNewFieldType] = useState('text');
    const [newFieldLabel, setNewFieldLabel] = useState('');

    const addField = () => {
        if (newFieldLabel.trim() === '') return;
        setFields([...fields, { type: newFieldType, label: newFieldLabel }]);
        setNewFieldLabel('');
    };

    const removeField = (index) => {
        setFields(fields.filter((_, i) => i !== index));
    };

    const saveForm = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/forms', {
                title,
                fields
            });
            alert(`Form saved successfully! ID: ${response.data._id}`);
            setTitle('');
            setFields([]);
        } catch (error) {
            console.error('Error saving form:', error);
            alert('Failed to save form. Check console and ensure backend is running.');
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Form Builder</h2>
            <input
                type="text"
                placeholder="Form Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ padding: '10px', width: '100%', marginBottom: '20px', fontSize: '1.2em' }}
            />

            <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                <h3>Add New Field</h3>
                <select
                    value={newFieldType}
                    onChange={(e) => setNewFieldType(e.target.value)}
                    style={{ padding: '8px', marginRight: '10px' }}
                >
                    <option value="text">Text Input</option>
                    <option value="textarea">Text Area</option>
                    <option value="checkbox">Checkbox</option>
                    <option value="radio">Radio Button</option>
                </select>
                <input
                    type="text"
                    placeholder="Field Label"
                    value={newFieldLabel}
                    onChange={(e) => setNewFieldLabel(e.target.value)}
                    style={{ padding: '8px', marginRight: '10px', width: '200px' }}
                />
                <button onClick={addField} style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
                    Add Field
                </button>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <h3>Form Preview ({fields.length} Fields)</h3>
                {fields.map((field, index) => (
                    <div key={index} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
                        <p style={{ margin: 0 }}>
                            **{field.label}** (Type: *{field.type}*)
                        </p>
                        <button onClick={() => removeField(index)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <button
                onClick={saveForm}
                disabled={title.trim() === '' || fields.length === 0}
                style={{ padding: '10px 20px', fontSize: '1.1em', backgroundColor: (title.trim() === '' || fields.length === 0) ? '#aaa' : '#28a745', color: 'white', border: 'none', cursor: 'pointer', width: '100%' }}
            >
                Save Form
            </button>
        </div>
    );
};

export default FormBuilder;