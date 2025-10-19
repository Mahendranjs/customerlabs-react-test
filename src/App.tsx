import React, { useState } from "react";
import axios from "axios";
import Modal from "./components/Modal";

interface SegmentData {
  segment_name: string;
  schema: Record<string, string>[];
}

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleSaveSegment = async (data: SegmentData): Promise<void> => {
    console.log("Sending Data:", data);
    try {
      await axios.post(
        "https://webhook.site/25cc2dbf-3944-49d3-92e7-fa28e39e30ec",
        data
      );
      alert("✅ Segment saved successfully!");
      setIsModalOpen(false);
    } catch (err) {
      alert("❌ Failed to send data");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <button
        onClick={() => setIsModalOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Save Segment
      </button>

      {isModalOpen && (
        <Modal
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveSegment}
        />
      )}
    </div>
  );
};

export default App;
