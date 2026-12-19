
import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface EquipmentRowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: EquipmentRowProps) {
  const isFree = item.status === "available";

  return (
    <li className={`row ${isFree ? "free" : "busy"}`}>
      <span>{item.name}</span>
      {" - "}
      <span>
        {isFree ? "ว่าง" : `ถูกยืมโดย ${item.borrowedBy}`}
      </span>

      {" "}

      {isFree ? (
        <button onClick={() => onBorrow(item.id)}>
          ยืม
        </button>
      ) : (
        <button onClick={() => onReturn(item.id)}>
          คืน
        </button>
      )}

      {" "}

      <button onClick={() => onRemove(item.id)}>
        ลบ
      </button>
    </li>
  );
}

export default EquipmentRow;
