function fmt(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}

export default function Results({ roi, paybackPeriod, totalNetProfit, monthlyNetProfit }) {
  const roiPositive = roi >= 0;

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>

      <div className="results-grid">
        <div className="result-item">
          <span className="result-label">ROI</span>
          <span className={`result-value ${roiPositive ? 'positive' : 'negative'}`}>
            {roi.toFixed(1)}%
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Payback Period</span>
          <span className="result-value">
            {paybackPeriod === null ? 'Never' : `${paybackPeriod} months`}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Total Net Profit</span>
          <span className={`result-value ${totalNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {fmt(totalNetProfit)}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Monthly Net Profit</span>
          <span className={`result-value ${monthlyNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {fmt(monthlyNetProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}
