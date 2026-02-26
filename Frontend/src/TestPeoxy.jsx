import { useEffect, useState } from "react"

export default function TestProxy() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch("/api/appliances")
      .then(res => res.json())
      .then(setData)
      .catch(err => setData({ error: err.message }))
  }, [])

  return (
    <pre style={{ padding: 20 }}>
      {JSON.stringify(data, null, 2)}
    </pre>
  )
}
