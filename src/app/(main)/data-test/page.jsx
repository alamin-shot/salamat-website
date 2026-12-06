"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

export default function DataTest() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Quick test fetch
    axios
      .get("https://web-api.salamatinnovation.com/api/v1/sliders")
      .then((res) => {
        // Just grab the length for the UI
        setCount(res.data);
      })
      .catch((err) => console.log("Fetch Error:", err.message));
  }, []);

  return (
    <div>
      <p>
        Items found: <strong></strong>
      </p>
    </div>
  );
}
