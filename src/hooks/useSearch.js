import { useSelector } from "react-redux";

export function useSearch(items, key = "title") {
  const searchText = useSelector((state) => state.searchSlice.searched);

  if (!searchText) return items; // no search → return all

  return items.filter((item) =>
    item[key]?.toLowerCase().includes(searchText.toLowerCase())
  );
}
