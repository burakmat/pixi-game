import React from "react";
import { DailyReport } from "./report";

type DailyReportProps = {
  report: DailyReport;
  close: () => void;
};

const DailyReportComponent: React.FC<DailyReportProps> = ({
  report,
  close,
}) => {
  return (
    <div className="p-6 bg-gray-100 rounded-lg">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Tur Sonu Raporu (Tur {report.turn})
      </h2>

      {/* Maceracılar */}
      <h3 className="text-lg font-semibold text-gray-700 mb-2">Maceracılar</h3>
      <div className="space-y-2 mb-4">
        {report.adventurers.map((item) => (
          <div
            key={item.name}
            className="bg-white p-4 rounded shadow-sm border border-gray-200"
          >
            <p>
              {item.name} (Seviye {item.getLevel})
            </p>
            <p>Durum: {item.activityStatus}</p>
          </div>
        ))}
      </div>

      {/* Tamamlanan Görevler */}
      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        Tamamlanan Görevler
      </h3>
      <div className="space-y-2 mb-4">
        {report.completedQuests.map((item) => (
          <div
            key={item.name}
            className="bg-white p-4 rounded shadow-sm border border-gray-200"
          >
            <p>{item.name}</p>
            <p>Sonuç: {item.outcome}</p>
          </div>
        ))}
      </div>

      {/* Kazanımlar */}
      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        Toplam Kazanımlar
      </h3>
      <p>Altın: {report.totalRewards.gold}</p>
      <p>İtibar: {report.totalRewards.reputation}</p>
      <p>Eşyalar: {report.totalRewards.items.join(", ")}</p>

      {/* Özel Olaylar */}
      <h3 className="text-lg font-semibold text-gray-700 mb-2 mt-4">
        Özel Olaylar
      </h3>
      <ul className="list-disc list-inside">
        {report.specialEvents.map((event, index) => (
          <li key={index}>- {event}</li>
        ))}
      </ul>

      {/* Kapat Butonu */}
      <div className="mt-6 text-right">
        <button
          onClick={close}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Kapat
        </button>
      </div>
    </div>
  );
};

export default DailyReportComponent;
