import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ASTRA` : "Trung tâm Ngoại ngữ ASTRA";
  }, [title]);
}
