export function LenderCard({ lender }) {
  return (
    <div style={{
      border: '1px solid #444',
      padding: 10,
      margin: 10,
      borderRadius: 6
    }}>
      <h3>{lender.name}</h3>
      <p>{lender.type}</p>
      <p>
        {lender.minRate}% – {lender.maxRate}%
      </p>
      <p>{lender.notes}</p>
    </div>
  )
}
