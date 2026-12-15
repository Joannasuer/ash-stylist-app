"use client";
import { useEffect, useState } from "react";
import { house, ventures } from "./ecosystem.config";

export function useDirectory() {
  const [rows, update] = useState(ventures);
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    fetch(house + "/api/ecosystem", {
      credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal,
    }).then(async response => {
      if (!response.ok) return;
      const list = await response.json();
      if (Array.isArray(list) && list.length &&
          list.every(v => typeof v?.name === "string" && typeof v.id === "string" &&
            typeof v.type === "string" && new URL(v.href).protocol === "https:") &&
          !controller.signal.aborted) update(list);
    }).catch(() => { /* retain bundled destinations when offline */ })
      .finally(() => clearTimeout(timer));
    return () => { controller.abort(); clearTimeout(timer); };
  }, []);
  return [{id:"hush", name:"HUSH", type:"The House", href:house}, ...rows];
}
