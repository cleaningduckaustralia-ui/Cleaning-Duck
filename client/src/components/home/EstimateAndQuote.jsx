import { useState } from 'react';
import PriceEstimator from './PriceEstimator';
import QuickQuoteForm from './QuickQuoteForm';
import { SERVICE_OPTIONS } from '../../utils/constants';

// The calculator with the quote form under it; the form carries over what was chosen.
const EstimateAndQuote = () => {
  const [quote, setQuote] = useState({ summary: '', beds: '' });

  const start = (next) => {
    setQuote(next);
    document.getElementById('quick-quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PriceEstimator onQuote={start} />
      <QuickQuoteForm estimate={quote.summary} defaultService={quote.beds && SERVICE_OPTIONS[0]} defaultBedrooms={quote.beds} />
    </>
  );
};

export default EstimateAndQuote;
