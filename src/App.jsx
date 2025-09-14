import React from "react";
import Tooltip from "./components/Tooltip";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black space-y-6 p-4">
      <h1 className="text-3xl font-bold">Mini Project 2: Tooltip</h1>
      <p>Hover over the elements below to see tooltips.</p>

      <div className="space-x-4">
        <Tooltip content="I'm a tooltip on top!" position="top">
          <button className="px-4 py-2 bg-blue-500 text-white rounded">Top</button>
        </Tooltip>

        <Tooltip content="I'm a tooltip on bottom!" position="bottom">
          <button className="px-4 py-2 bg-green-500 text-white rounded">Bottom</button>
        </Tooltip>

        <Tooltip content="I'm a tooltip on left!" position="left">
          <button className="px-4 py-2 bg-yellow-500 text-black rounded">Left</button>
        </Tooltip>

        <Tooltip content="I'm a tooltip on right!" position="right">
          <button className="px-4 py-2 bg-red-500 text-white rounded">Right</button>
        </Tooltip>
      </div>
    </div>
  );
}


