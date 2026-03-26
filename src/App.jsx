import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import { calculateROI } from './utils/calculations';

const defaults = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

export default function App() {
  const [values, setValues] = useState(defaults);
  const { roi, paybackPeriod, totalNetProfit, monthlyNetProfit, cashFlowData } =
    calculateROI(values);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>Business ROI Calculator</h1>
        <p>Enter your numbers to see your return on investment instantly.</p>
      </header>

      <main className="app-layout">
        <div className="col-left">
          <InputForm values={values} onChange={setValues} />
        </div>

        <div className="col-right">
          <Results
            roi={roi}
            paybackPeriod={paybackPeriod}
            totalNetProfit={totalNetProfit}
            monthlyNetProfit={monthlyNetProfit}
          />
          <CashFlowChart data={cashFlowData} />
        </div>
      </main>
    </div>
  );
}
