import React from "react";

export default async function HealthPage() {
    const res = await fetch("http://localhost:4000/health", {
      cache: "no-store",
    });
    const data = await res.json();
  
    return (
        <main className="p-8">
        <h1 className="text-xl font-bold">Backend Health</h1>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </main>
  
    );
  }
  