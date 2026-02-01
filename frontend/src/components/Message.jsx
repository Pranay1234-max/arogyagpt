import ReactMarkdown from 'react-markdown';
import '../styles/chat.css';

const Message = ({ text, sender, severity }) => {
    const isBot = sender === 'bot';
    const showSeverity = isBot && severity && (severity === 'HIGH' || severity === 'LOW');

    return (
        <div className={`message-wrapper ${sender}`}>
            <div className={`message-bubble ${showSeverity ? `severity-${severity.toLowerCase()}` : ''}`}>

                {showSeverity && (
                    <div className={`severity-badge ${severity}`}>
                        {severity} SEVERITY
                    </div>
                )}

                <div className="message-text">
                    <div className="markdown-content">
                        <ReactMarkdown>{text}</ReactMarkdown>
                    </div>
                </div>

                {isBot && (
                    <div className="disclaimer">
                        ArogyaGPT - Not medical advice.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Message;
