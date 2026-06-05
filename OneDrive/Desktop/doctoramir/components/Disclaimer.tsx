import React from 'react';
import { AlertCircle } from 'lucide-react';

interface DisclaimerProps {
  text: string;
}

const Disclaimer: React.FC<DisclaimerProps> = ({ text }) => {
  return (
    <footer className="bg-amber-50 border-t border-amber-200 text-amber-900 py-3 px-4 text-center text-xs z-30 shadow-md">
      <div className="max-w-4xl mx-auto flex items-center justify-center gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <p className="leading-relaxed">
          <strong>⚠️ </strong>{text}
        </p>
      </div>
    </footer>
  );
};

export default Disclaimer;
