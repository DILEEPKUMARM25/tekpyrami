import { useEffect, useState } from "react";
 
function useDebouce(value, delay) {
  //mirror
 
  const [debouceSearch, setDebouceSearch] = useState(value); // value = mirror debouceSearch= mirror
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouceSearch(value); //setDebouceSearch=
    }, delay); //500
 
    return () => clearTimeout(timer);
  }, [value, delay]);
 
  return debouceSearch;
}
export default useDebouce;