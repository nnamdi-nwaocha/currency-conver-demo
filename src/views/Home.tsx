export const Home = () => {
  return (
    <html>
      <body>
        <h1>Currency Converter API</h1>
        <p>Available endpoints:</p>
        <ul>
          <li>GET /api/rates</li>
          <li>GET /api/convert/:from/:to</li>
          <li>GET /api/convert/:from/:to/:amount</li>
          <li>GET /api/history/*</li>
        </ul>
      </body>
    </html>
  )
}

