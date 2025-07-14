import React from 'react';
import { tables } from '../data/schemaData';
import Table from './Table';
import Relationship from './Relationship';

interface Column {
  name: string;
  type: string;
  isPrimary?: boolean;
  foreignKey?: {
    references: string;
  };
}

const SchemaVisualizer: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-around gap-8 p-8">
      {tables.map((table) => (
        <Table key={table.name} table={table} />
      ))}
      <div>{/* <div className="absolute top-0 left-0 w-full h-full"> */}
        {tables.map((table) => 
          table.columns.map((col: Column) => 
            col?.foreignKey && (
              <Relationship 
                key={col.name} 
                sourceTable={table.name} 
                targetTable={col?.foreignKey.references.split('.')[0]} 
              />
            )
          )
        )}
      </div>
    </div>
  );
};

export default SchemaVisualizer;
