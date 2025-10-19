import React, { useState } from "react";

interface SchemaOption {
  label: string;
  value: string;
}

interface ModalProps {
  onClose: () => void;
  onSave: (data: SegmentData) => void;
}

interface SegmentData {
  segment_name: string;
  schema: Record<string, string>[];
}

const schemaOptions: SchemaOption[] = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

const Modal: React.FC<ModalProps> = ({ onClose, onSave }) => {
  const [segmentName, setSegmentName] = useState<string>("");
  const [schemas, setSchemas] = useState<SchemaOption[]>([]);
  const [selectedSchema, setSelectedSchema] = useState<string>("");

  const handleAddSchema = (): void => {
    if (!selectedSchema) return;
    const schemaObj = schemaOptions.find((s) => s.value === selectedSchema);
    if (!schemaObj) return;
    setSchemas((prev) => [...prev, schemaObj]);
    setSelectedSchema("");
  };

  const handleSchemaChange = (index: number, newValue: string): void => {
    const updatedSchemas = [...schemas];
    const newSchema = schemaOptions.find((s) => s.value === newValue);
    if (newSchema) updatedSchemas[index] = newSchema;
    setSchemas(updatedSchemas);
  };

  const handleSave = (): void => {
    const formattedData: SegmentData = {
      segment_name: segmentName,
      schema: schemas.map((s) => ({ [s.value]: s.label })),
    };
    onSave(formattedData);
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !schemas.some((s) => s.value === opt.value)
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96">
        <h2 className="text-xl font-semibold mb-4">Save Segment</h2>

        <label className="block mb-2 text-sm font-medium">Segment Name</label>
        <input
          type="text"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
          placeholder="Enter segment name"
          className="border w-full px-3 py-2 rounded mb-4"
        />

        <div className="border border-blue-300 p-3 rounded bg-blue-50 mb-4">
          {schemas.map((schema, index) => (
            <select
              key={index}
              className="border w-full mb-2 p-2 rounded"
              value={schema.value}
              onChange={(e) => handleSchemaChange(index, e.target.value)}
            >
              {[schema, ...availableOptions]
                .filter(
                  (opt, i, arr) =>
                    arr.findIndex((o) => o.value === opt.value) === i
                )
                .map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
            </select>
          ))}

          <div className="flex gap-2 items-center">
            <select
              value={selectedSchema}
              onChange={(e) => setSelectedSchema(e.target.value)}
              className="border px-3 py-2 rounded flex-1"
            >
              <option value="">Add schema to segment</option>
              {availableOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <button
              onClick={handleAddSchema}
              className="text-blue-600 text-sm font-medium"
            >
              + Add new schema
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!segmentName || schemas.length === 0}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            Save the Segment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
