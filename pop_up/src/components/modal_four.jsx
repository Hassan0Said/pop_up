import React, { useState } from "react";
import "../App.css";

const Modal_Four = ({ show, onClose }) => {
  const [fileUploaded, setFileUploaded] = useState(false);

  if (!show) return null;

  const handleFileUpload = (e) => {
    if (e.target.files.length > 0) {
      setFileUploaded(true);
    }
  };

  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="popup">
        <button className="close-btn" onClick={onClose}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.875 10.875L0.75 0.75"
              stroke="#8C94A3"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0.75 10.875L10.875 0.75"
              stroke="#8C94A3"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <h2>Attach File</h2>
        <div className="divider"></div>

        <div className="file-box">
          <p className="file-title">Attach File</p>
          <p className="file-sub">
            Drag and drop a file or <label htmlFor="fileInput" className="browse">browse file</label>
          </p>
          <input
            id="fileInput"
            type="file"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
        </div>

        <div className="buttons-space">
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="attach"
            style={{
              backgroundColor: fileUploaded ? "#ff7f32" : "#FFDDD1",
              color: fileUploaded ? "white" : "#1D2026",
            }}
          >
            Attach File
          </button>
        </div>
      </div>
    </>
  );
};

export default Modal_Four;
