import React, { useRef } from 'react';
import Draggable from 'react-draggable';

interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
  foreignKey?: {
    references: string;
  };
}

interface TableProps {
  table: {
    name: string;
    columns: Column[];
  };
}

const Table: React.FC<TableProps> = ({ table }) => {
  const dragRef = useRef<HTMLDivElement | null>(null);

  return (
    <Draggable nodeRef={dragRef as React.RefObject<HTMLElement>}>
      <div
        ref={dragRef}
        className="border p-4 rounded shadow-lg w-72"
        style={{ position: 'relative' }} // Ensure the table is positioned so it can be dragged
      >
        <h2 className="text-lg font-bold">{table.name}</h2>
        <div className="mt-4">
          {table.columns.map((column) => (
            <div key={column.name} className="flex justify-between text-sm">
              <span>{column.name}</span>
              <span className="text-gray-500">{column.type}</span>
            </div>
          ))}
        </div>
      </div>
    </Draggable>
  );
};

export default Table;
