import { createContext } from "react"

const data = "this is mock data";

const DataContext = createContext();

function DataProvider({children}) {

  return (
    <DataContext value={data}>
        {children}
    </DataContext>
  )
}

export default DataProvider;
export {DataContext}