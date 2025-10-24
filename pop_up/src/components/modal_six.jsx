import React, { useState } from "react";
import "../App.css";

const ModalDescription = ({ show, onClose }) => {
  const [uploaded, setUploaded] = useState(false);

  if (!show) return null;

  const handleAdd = () => {
    setUploaded(true);
    setTimeout(() => setUploaded(false), 2000);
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

        <h2>Add Lecture Description</h2>
        <div className="divider"></div>
        <label>Description</label>
        <textarea
          className="description-box"
          placeholder="Write your lecture description here..."
        ></textarea>

        <div className="buttons-space">
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className={`add-description ${uploaded ? "uploaded" : ""}`}
            onClick={handleAdd}
          >
            Add Description
          </button>
        </div>
      </div>
    </>
  );
};

export default ModalDescription;
