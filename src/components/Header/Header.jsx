import React, { useState, useEffect } from "react";

const Header = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  //   converting the english number to bangla number
  const toBnNum = (num) => {
    const symbols = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num
      .toString()
      .split("")
      .map((d) => symbols[d] || d)
      .join("");
  };

  const getBanglaDate = (date) => {
    const day = date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();

    const bnMonths = [
      "বৈশাখ",
      "জ্যৈষ্ঠ",
      "আষাঢ়",
      "শ্রাবণ",
      "ভাদ্র",
      "আশ্বিন",
      "কার্তিক",
      "অগ্রহায়ণ",
      "পৌষ",
      "মাঘ",
      "ফাল্গুন",
      "চৈত্র",
    ];

    let bnDay, bnMonth, bnYear;
    bnYear = month < 3 || (month === 3 && day < 14) ? year - 594 : year - 593;

    // bangladesh calendar logic based on the revised calendar used in Bangladesh
    if (month === 3 && day >= 14) {
      bnMonth = bnMonths[0];
      bnDay = day - 13;
    } else if (month === 4 && day >= 15) {
      bnMonth = bnMonths[1];
      bnDay = day - 14;
    } else if (month === 5 && day >= 16) {
      bnMonth = bnMonths[2];
      bnDay = day - 15;
    } else if (month === 6 && day >= 17) {
      bnMonth = bnMonths[3];
      bnDay = day - 16;
    } else if (month === 7 && day >= 17) {
      bnMonth = bnMonths[4];
      bnDay = day - 16;
    } else if (month === 8 && day >= 17) {
      bnMonth = bnMonths[5];
      bnDay = day - 16;
    } else if (month === 9 && day >= 18) {
      bnMonth = bnMonths[6];
      bnDay = day - 17;
    } else if (month === 10 && day >= 17) {
      bnMonth = bnMonths[7];
      bnDay = day - 16;
    } else if (month === 11 && day >= 16) {
      bnMonth = bnMonths[8];
      bnDay = day - 15;
    } else if (month === 0 && day >= 15) {
      bnMonth = bnMonths[9];
      bnDay = day - 14;
    } else if (month === 1 && day >= 14) {
      bnMonth = bnMonths[10];
      bnDay = day - 13;
    } else if (month === 2 && day >= 15) {
      bnMonth = bnMonths[11];
      bnDay = day - 14;
    } else {
      const prevIdx = (month + 8) % 12;
      bnMonth = bnMonths[prevIdx];
      bnDay = day + 15;
    }

    return `${toBnNum(bnDay)} ${bnMonth}, ${toBnNum(bnYear)}`;
  };

  // formating the date and time in english
  const enDate = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const enTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <header className="bg-slate-900 text-white p-4 border-b-4 border-orange-600 shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-2xl font-black italic">F</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter">
              FUELMASTER{" "}
              <span className="text-orange-500 font-light">SYSTEMS</span>
            </h1>
            <p className="text-[9px] tracking-[0.2em] text-slate-400 font-bold uppercase">
              Dhaka, Bangladesh
            </p>
          </div>
        </div>

        {/* right side: date and time */}
        <div className="flex flex-col items-center md:items-end">
          {/* date section (together) */}
          <div className="flex items-center gap-3 text-sm font-medium text-slate-300 bg-slate-800 px-4 py-1.5 rounded-full mb-2">
            <span>{getBanglaDate(now)}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span>{enDate}</span>
          </div>

          {/* time section (separate and large) */}
          <div className="text-4xl font-mono font-black text-orange-500 tabular-nums drop-shadow-sm">
            {enTime}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
