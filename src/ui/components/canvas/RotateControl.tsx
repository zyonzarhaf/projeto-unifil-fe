import { useUpdateNodeInternals } from "@xyflow/react";
import { drag } from "d3-drag";
import { select } from "d3-selection";
import { memo, useEffect, useRef } from "react";

type RotateControlProps = {
  nodeId: string;
  rotation: number;
  onRotate: (deg: number) => void;
};

const RotateControlBase = ({
  nodeId,
  rotation,
  onRotate,
}: RotateControlProps) => {
  const controlRef = useRef<HTMLDivElement>(null);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    if (!controlRef.current) return;

    const selection = select(controlRef.current);
    const dragHandler = drag<HTMLDivElement, unknown>().on("drag", (evt) => {
      const dx = evt.x - 100;
      const dy = evt.y - 100;
      const rad = Math.atan2(dx, dy);
      const deg = rad * (180 / Math.PI);
      onRotate(180 - deg);
      updateNodeInternals(nodeId);
    });

    selection.call(dragHandler);
  }, [nodeId, onRotate, updateNodeInternals]);

  return (
    <div
      ref={controlRef}
      className="nodrag canvas-rotate-control"
      title={`${Math.round(rotation)}°`}
    />
  );
};

export const RotateControl = memo(RotateControlBase);
