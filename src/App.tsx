
import { useState } from "react";
import type { Equipment } from "./types";

import { loadItems, saveItems } from "./data/store";

import {
  listAvailable,
  borrowItem,
  returnItem,
  removeItem,
  addItem,
} from "./domain/borrowRules";

import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableItems = listAvailable(items);

  // เปลี่ยนชื่อแท็บตามจำนวนอุปกรณ์ที่ว่าง
  useDocumentTitle(`ว่าง ${availableItems.length} ชิ้น`);

  // ยืมอุปกรณ์
  const handleBorrow = (id: number): void => {
    try {
      const nextItems = borrowItem(items, id, USER_ID);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถยืมอุปกรณ์ได้"
      );
    }
  };

  // คืนอุปกรณ์
  const handleReturn = (id: number): void => {
    try {
      const nextItems = returnItem(items, id);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถคืนอุปกรณ์ได้"
      );
    }
  };

  // ลบอุปกรณ์
  const handleRemove = (id: number): void => {
    try {
      const nextItems = removeItem(items, id);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถลบอุปกรณ์ได้"
      );
    }
  };

  // เพิ่มอุปกรณ์
  const handleAdd = (name: string): boolean => {
    try {
      const nextItems = addItem(items, name);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");

      return true;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถเพิ่มอุปกรณ์ได้"
      );

      return false;
    }
  };

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      {/* ปุ่มเปิดและซ่อนฟอร์ม */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
      >
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {/* แสดงฟอร์มเมื่อ open เป็น true */}
      {open && <AddForm onAdd={handleAdd} />}

      {/* แสดงข้อความ Error */}
      {message !== "" && (
        <p role="alert">{message}</p>
      )}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableItems.length}
      </p>
    </main>
  );
}
