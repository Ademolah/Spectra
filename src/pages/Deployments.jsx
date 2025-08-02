import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import axios from "axios";

const Deployments = () => {
  const [logs, setLogs] = useState([]);
  const [deploying, setDeploying] = useState(false);
  const [repo, setRepo] = useState("");
  const [status, setStatus] = useState("");
  const token = localStorage.getItem("spectra_token");

  const handleDeploy = async () => {
    if (!repo) return;

    try {
      setDeploying(true);
      setStatus("Starting deployment...");
      setLogs(["Connecting to server...", "Initializing..."]);

      const res = await axios.post(
        "http://localhost:4000/api/deployments/deploy",
        { repoUrl: repo },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success) {
        setLogs((prev) => [...prev, "✅ Deployment started successfully!"]);
        setStatus("Deployment triggered.");
      } else {
        throw new Error("Deployment failed");
      }
    } catch (error) {
      setLogs((prev) => [...prev, "❌ Deployment failed"]);
      setStatus("Failed.");
    } finally {
      setDeploying(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-[#00477B] mb-6">Live Deployments</h2>

      <div className="bg-white rounded-xl shadow p-6 space-y-6 border border-gray-200">
        {/* Repo Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700">GitHub Repository URL</label>
          <input
            type="text"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            placeholder="https://github.com/your-username/your-repo"
            className="mt-2 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#50D6FE]"
          />
        </div>

        {/* Deploy Button */}
        <button
          onClick={handleDeploy}
          disabled={deploying}
          className="bg-[#00477B] hover:bg-[#00365d] text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 transition"
        >
          {deploying ? "Deploying..." : "Deploy"}
        </button>

        {/* Build Logs */}
        <div className="mt-4 bg-black text-green-400 font-mono text-sm rounded-lg p-4 h-60 overflow-y-auto shadow-inner">
          <div className="flex items-center gap-2 text-white mb-2">
            <Terminal size={16} /> <span>Terminal Output</span>
          </div>
          {logs.map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>

        {/* Status */}
        <div className="text-sm text-gray-600 mt-2">
          Current status: <span className="font-semibold">{status}</span>
        </div>
      </div>
    </div>
  );
};

export default Deployments;
