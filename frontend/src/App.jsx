import React, { useState } from 'react';
import FormBuilder from './components/FormBuilder';
import UserForm from './components/UserForm';
import ViewResponses from './components/ViewResponses';
import './App.css'; // Assuming you kept the default Vite/React CSS file

function App() {
    const [view, setView] = useState('builder'); // 'builder', 'form', 'responses'

    const renderView = () => {
        switch (view) {
            case 'builder':
                return <FormBuilder />;
            case 'form':
                return <UserForm />;
            case 'responses':
                return <ViewResponses />;
            default:
                return <FormBuilder />;
        }
    };

    return (
        <div className="App">
            <header style={headerStyle}>
                <h1>No-Code Form Builder (MERN)</h1>
                <nav>
                    <button style={view === 'builder' ? activeButtonStyle : buttonStyle} onClick={() => setView('builder')}>
                        Build Forms
                    </button>
                    <button style={view === 'form' ? activeButtonStyle : buttonStyle} onClick={() => setView('form')}>
                        Use Form
                    </button>
                    <button style={view === 'responses' ? activeButtonStyle : buttonStyle} onClick={() => setView('responses')}>
                        View Responses
                    </button>
                </nav>
            </header>
            <main>
                {renderView()}
            </main>
        </div>
    );
}

const headerStyle = {
    backgroundColor: '#333',
    padding: '20px',
    color: 'white',
    textAlign: 'center',
    marginBottom: '20px',
};

const buttonStyle = {
    padding: '10px 15px',
    margin: '0 5px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: '#555',
    color: 'white',
};

const activeButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#007bff',
    fontWeight: 'bold',
};

export default App;
     