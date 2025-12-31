
import React, { useState, useRef, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

interface ShareDropdownProps {
  title: string;
  rows: string[];
  cols: string[];
  dataGetter: (row: string, col: string) => string | number;
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

const ShareDropdown: React.FC<ShareDropdownProps> = ({ title, rows, cols, dataGetter, showToast }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const exportExcel = () => {
    try {
      let csv = 'Metric,' + cols.map(c => `"${c}"`).join(',') + '\n';
      rows.forEach(row => {
        csv += `"${row}",` + cols.map(col => {
          const val = dataGetter(row, col);
          return typeof val === 'string' ? `"${val}"` : val;
        }).join(',') + '\n';
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `${title.replace(/\s+/g, '_')}_Report.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Excel report downloaded!', 'success');
      setIsOpen(false);
    } catch (e) {
      showToast('Failed to export Excel', 'info');
    }
  };

  const exportPDF = () => {
    try {
      showToast('Generating PDF...', 'info');
      setIsOpen(false);

      // Create new PDF document
      const doc = new jsPDF({
        orientation: cols.length > 5 ? 'landscape' : 'portrait',
        unit: 'mm',
        format: 'a4'
      }) as any;

      const reportTitle = title.replace(/_/g, ' ');
      const dateStr = new Date().toLocaleDateString();

      // Header
      doc.setFontSize(18);
      doc.setTextColor(15, 23, 42); // slate-900
      doc.text('Mauricio Setters Activity Report', 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139); // slate-500
      doc.text(`Report: ${reportTitle}`, 14, 27);
      doc.text(`Date: ${dateStr}`, 14, 32);

      // Prepare Table Data
      const head = [['Metric', ...cols]];
      const body = rows.map(row => [
        row,
        ...cols.map(col => String(dataGetter(row, col)))
      ]);

      // Generate Table
      doc.autoTable({
        head: head,
        body: body,
        startY: 40,
        theme: 'striped',
        headStyles: { 
          fillColor: [15, 23, 42], // slate-900
          textColor: [255, 255, 255],
          fontSize: 8,
          fontStyle: 'bold',
          halign: 'left'
        },
        bodyStyles: { 
          fontSize: 7,
          cellPadding: 3
        },
        alternateRowStyles: {
          fillColor: [248, 250, 252] // slate-50
        },
        margin: { top: 40, left: 14, right: 14, bottom: 20 },
        didDrawPage: (data: any) => {
          // Footer
          const str = 'Page ' + doc.internal.getNumberOfPages();
          doc.setFontSize(8);
          doc.setTextColor(150);
          doc.text(str, data.settings.margin.left, doc.internal.pageSize.height - 10);
        }
      });

      // Download
      doc.save(`${title.replace(/\s+/g, '_')}_Report.pdf`);
      showToast('PDF report downloaded!', 'success');
    } catch (e) {
      console.error(e);
      showToast('Failed to generate PDF', 'info');
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-4 py-2 bg-white dark:bg-slate-950 border border-slate-900 dark:border-slate-100 rounded-xl text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-950 transition-all duration-200 shadow-sm group"
      >
        <span className="material-icons-outlined text-lg mr-2">share</span>
        Share
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-[60] animate-in fade-in slide-in-from-top-2">
          <div className="px-3 py-2 border-b dark:border-slate-800 mb-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Download Options</p>
          </div>
          <button 
            onClick={exportExcel}
            className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-3"
          >
            <span className="material-icons-outlined text-green-500">description</span>
            Download Excel (.csv)
          </button>
          <button 
            onClick={exportPDF}
            className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-3"
          >
            <span className="material-icons-outlined text-red-500">picture_as_pdf</span>
            Download PDF (.pdf)
          </button>
        </div>
      )}
    </div>
  );
};

export default ShareDropdown;
