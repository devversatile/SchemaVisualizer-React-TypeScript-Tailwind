import React, { useEffect, useState, useRef } from 'react';

interface RelationshipProps {
  sourceTable: string;
  targetTable: string;
}

const Relationship: React.FC<RelationshipProps> = ({ sourceTable, targetTable }) => {
  const [lineCoordinates, setLineCoordinates] = useState({ x1: 0, y1: 0, x2: 0, y2: 0 });
  
  const sourceRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateLineCoordinates = () => {
      if (sourceRef.current && targetRef.current) {
        // Get the bounding rectangle of both source and target tables
        const sourceRect = sourceRef.current.getBoundingClientRect();
        const targetRect = targetRef.current.getBoundingClientRect();

        // Calculate the center positions of the source and target tables
        const sourceCenterX = sourceRect.left + sourceRect.width / 2;
        const sourceCenterY = sourceRect.top + sourceRect.height / 2;
        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;

        // Update the line coordinates to draw the line between the centers of the tables
        setLineCoordinates({
          x1: sourceCenterX,
          y1: sourceCenterY,
          x2: targetCenterX,
          y2: targetCenterY,
        });
      }
    };

    // Update line coordinates when the component mounts and on window resize
    updateLineCoordinates();
    window.addEventListener('resize', updateLineCoordinates);

    return () => {
      window.removeEventListener('resize', updateLineCoordinates);
    };
  }, [sourceTable, targetTable]);

  return (
    <>
      {/* Render the line between the source and target tables */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', zIndex: -1 }} // Ensure it's below the tables
      >
        <line
          x1={lineCoordinates.x1}
          y1={lineCoordinates.y1}
          x2={lineCoordinates.x2}
          y2={lineCoordinates.y2}
          strokeWidth="2"
          stroke="blue"
        />
      </svg>

      {/* Add references to the tables so we can get their positions */}
      <div ref={sourceRef} />
      <div ref={targetRef} />
    </>
  );
};

export default Relationship;
