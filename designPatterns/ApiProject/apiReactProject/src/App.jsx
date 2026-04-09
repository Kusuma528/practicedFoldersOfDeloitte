import { useState } from 'react'
import './App.css'
import { Counter } from './components/counter'
import { SearchBar } from './components/searchBar'
import { SearchText } from './components/searchText'

function App() {

  const [searchText, setSearchText] = useState("")

  const callApi = (url, data) => {
    console.log("calling api with data:", data)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = { name: "test user" }
    callApi("/api", data)
  }

  return (
    <>
      <h1>welcome to our team app</h1>

      <Counter />

      <SearchBar 
        searchText={searchText} 
        setSearchText={setSearchText} 
      />

     
      <SearchText searchText={searchText} />

      <form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default App