import React, { useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { X, Camera, RotateCw } from 'lucide-react';
import '../styles/chat.css';

const videoConstraints = {
    width: 720,
    height: 720,
    facingMode: "user"
};

const CameraCapture = ({ isOpen, onClose, onCapture }) => {
    const webcamRef = useRef(null);
    const [facingMode, setFacingMode] = React.useState("user");

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        onCapture(imageSrc);
        onClose();
    }, [webcamRef, onCapture, onClose]);

    const toggleCamera = () => {
        setFacingMode(prev => prev === "user" ? "environment" : "user");
    };

    if (!isOpen) return null;

    return (
        <div className="camera-modal-overlay">
            <div className="camera-modal">
                <div className="camera-header">
                    <h3>Take Photo</h3>
                    <button onClick={onClose} className="close-btn">
                        <X size={24} />
                    </button>
                </div>

                <div className="camera-view">
                    <Webcam
                        audio={false}
                        height={400} // limited height for modal
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        width="100%"
                        videoConstraints={{ ...videoConstraints, facingMode }}
                        className="webcam-feid"
                    />
                </div>

                <div className="camera-controls">
                    <button onClick={toggleCamera} className="control-btn secondary" title="Switch Camera">
                        <RotateCw size={24} />
                    </button>

                    <button onClick={capture} className="capture-btn">
                        <div className="capture-inner"></div>
                    </button>

                    <div style={{ width: 40 }}></div> {/* Spacer for balance */}
                </div>
            </div>
        </div>
    );
};

export default CameraCapture;
