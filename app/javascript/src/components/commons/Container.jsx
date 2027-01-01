import React from "react";

import NavBar from "components/NavBar";

const Container = ({ children }) => (
  <div className="flex min-h-screen bg-white">
    <NavBar />
    <main className="flex-1 overflow-y-auto px-12 py-10">
      <div className="max-w-5xl">{children}</div>
    </main>
  </div>
);

export default Container;
