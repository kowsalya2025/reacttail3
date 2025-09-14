import React, { useState } from "react";

export default function Tooltip({ content, children, position = "top" }) {
  const [visible, setVisible] = useState(false);

  const posClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div className="relative inline-block" 
         onMouseEnter={() => setVisible(true)}
         onMouseLeave={() => setVisible(false)}>
      {children}
      {visible && (
        <div className={`absolute ${posClasses[position]} bg-black text-white text-sm px-2 py-1 rounded shadow-lg z-50`}>
          {content}
        </div>
      )}
    </div>
  );
}
