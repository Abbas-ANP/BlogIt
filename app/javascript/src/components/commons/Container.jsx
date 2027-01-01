import React from "react";

import NavBar from "components/NavBar";

const Container = ({ children }) => (
  <div className="flex min-h-screen bg-gray-50">
    <NavBar />
    <main className="flex-1 overflow-y-auto p-8">
      <div className="mx-auto max-w-4xl">{children}</div>
    </main>
  </div>
);

export default Container;
