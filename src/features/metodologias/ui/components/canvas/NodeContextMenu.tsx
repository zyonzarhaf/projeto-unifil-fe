import { Menu } from "@mantine/core";
import { IconLink, IconLinkOff, IconTrash } from "@tabler/icons-react";
import { memo, useEffect, useRef } from "react";

type NodeContextMenuProps = {
  nodeId: string;
  x: number;
  y: number;
  hasBind: boolean;
  onClose: () => void;
  onDelete: () => void;
  onBind: () => void;
  onUnbind: () => void;
};

const NodeContextMenu = ({
  x,
  y,
  hasBind,
  onClose,
  onDelete,
  onBind,
  onUnbind,
}: NodeContextMenuProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as HTMLElement)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: y,
        left: x,
        zIndex: 1000,
      }}
    >
      <Menu opened withArrow shadow="md">
        <Menu.Dropdown>
          {hasBind ? (
            <Menu.Item
              leftSection={<IconLinkOff size={14} />}
              onClick={onUnbind}
            >
              Remover associação
            </Menu.Item>
          ) : (
            <Menu.Item
              leftSection={<IconLink size={14} />}
              onClick={onBind}
            >
              Associar a entidade
            </Menu.Item>
          )}
          <Menu.Divider />
          <Menu.Item
            color="red"
            leftSection={<IconTrash size={14} />}
            onClick={onDelete}
          >
            Excluir nó
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </div>
  );
};

export default memo(NodeContextMenu);
