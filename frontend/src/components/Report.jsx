import { useEffect } from 'react';
import { generatePDF } from '../utils/pdfGenerator';
import { pct, getProfile } from '../utils/data';

export default function Report({ user, reportData }) {

  useEffect(() => {
    if (reportData && user) {
      const secScores = reportData;
      const total = Object.values(secScores).reduce((a, b) => a + b, 0);
      const totalPct = pct(total, 250);
      const prof = getProfile(total);

      const fullData = { secScores, total, totalPct, prof };

      try { localStorage.setItem('mp_last', JSON.stringify({ ...fullData, date: new Date().toISOString() })); } catch (err) { console.warn('LocalStorage error', err); }

      // Log data to MERN Backend
      fetch('http://localhost:5000/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, reportData: fullData })
      }).catch(err => console.error('Failed to sync with backend:', err));

      // Auto-download after a short delay
      setTimeout(() => {
        generatePDF(user, fullData);
      }, 500);
    }
  }, [reportData, user]);

  const handleDownload = () => {
    if (reportData && user) {
      const total = Object.values(reportData).reduce((a, b) => a + b, 0);
      const totalPct = pct(total, 250);
      const prof = getProfile(total);
      generatePDF(user, { secScores: reportData, total, totalPct, prof });
    }
  };

  return (
    <div className="bg-bg min-h-screen flex items-center justify-center p-8 relative z-10 w-full">
      <div className="w-full max-w-[620px] bg-bg2 border border-white/10 rounded-[28px] p-9 text-center animate-fadeUp">
        <div className="font-display text-[28px] font-bold mb-2">Thank you for attending the test</div>
        <div className="text-[13px] text-text2 leading-[1.7] mb-6">
          Your assessment is complete. Your report PDF is being downloaded automatically.
        </div>
        <button
          className="btn btn-gold text-[15px]"
          onClick={handleDownload}
        >
          Download Report Again
        </button>
        <div className="text-[12px] text-text3 mt-4">
          You can close this tab after the download finishes.
        </div>
      </div>
    </div>
  );
}
