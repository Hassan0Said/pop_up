import React, { useState } from "react";
import "../App.css";

const ModalThree = ({ show, onClose }) => {
  const [captionAdded, setCaptionAdded] = useState(false);
  const [caption, setCaption] = useState("");

  if (!show) return null;

  const handleAddCaption = () => {
    if (caption.trim() !== "") {
      setCaptionAdded(true);
      setTimeout(() => {
        onClose();
      }, 800);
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

        <h2>Add Lecture Caption</h2>
        <div className="divider"></div>

        <label>Caption</label>
        <textarea
          placeholder="Write your lecture caption here..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="caption-box"
        ></textarea>

        <div className="buttons-space">
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className={`add-caption ${captionAdded ? "uploaded" : ""}`}
            onClick={handleAddCaption}
          >
            Add Caption
          </button>
        </div>
      </div>
    </>
  );
};

export default ModalThree;
