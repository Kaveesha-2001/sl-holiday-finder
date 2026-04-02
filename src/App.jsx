import React, { useState, useEffect } from 'react';

function App() {
  // State for data, loading status, and user filters
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState("2026");
  const [month, setMonth] = useState("4");

  // API Key 
  const API_KEY = "KR1c8WDrMXOxafOuu3cLaQJCOh7DzZUH"; 

  // Fetch data whenever year or month changes
  useEffect(() => {
    const fetchHolidays = async () => {
      setLoading(true);
      try {
        const url = `https://calendarific.com/api/v2/holidays?&api_key=${API_KEY}&country=LK&year=${year}&month=${month}`;
        const res = await fetch(url);
        const data = await res.json();
        setHolidays(data.response.holidays || []);
      } catch (err) {
        console.error("Fetch Error:", err);
        setHolidays([]);
      } finally {
        setLoading(false);
      }
    };
    fetchHolidays();
  }, [year, month]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans p-5 md:p-10">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
      </div>

      <header className="max-w-5xl mx-auto text-center mb-12">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 bg-gradient-to-b from-white to-blue-400 bg-clip-text text-transparent tracking-tight leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            SRI LANKA HOLIDAYS
          </h1>
          <p className="text-slate-300 text-xl font-medium tracking-wide">
            Explore and filter public holidays with elegance
          </p>

        <div className="mt-10 flex flex-wrap justify-center gap-6 bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl">
          <div className="flex flex-col items-start gap-2">
            <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest ml-1">Select Year</label>
            <select 
              value={year} 
              onChange={(e) => setYear(e.target.value)}
              className="bg-slate-800 border-2 border-slate-700 p-4 rounded-xl font-bold text-lg text-white w-32 outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              {Array.from({ length: 31 }, (_, i) => 2000 + i).map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col items-start gap-2">
            <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest ml-1">Select Month</label>
            <select 
              value={month} 
              onChange={(e) => setMonth(e.target.value)}
              className="bg-slate-800 border-2 border-slate-700 p-4 rounded-xl font-bold text-lg text-white w-48 outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto">
        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 font-bold text-indigo-400 animate-pulse">Syncing with Calendar API...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {holidays.length > 0 ? (
              holidays.map((h, i) => (
                <div key={i} className="group relative bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20 hover:border-blue-400/50 transition-all duration-500 shadow-2xl flex flex-col">
                  
                  {/* Top section with Date and Type */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-blue-400 font-black text-lg tracking-widest uppercase">
                      {h.date.iso}
                    </div>
                    <div className="text-[10px] font-black text-blue-200 bg-blue-600/30 px-3 py-1 rounded-full border border-blue-400/30 uppercase">
                      {h.type[0]}
                    </div>
                  </div>

                  {/* Holiday Name */}
                  <h3 className="text-3xl font-black text-white mb-4 leading-tight group-hover:text-blue-300 transition-colors">
                    {h.name}
                  </h3>

                  {/* Holiday Description */}
                  <p className="text-slate-200 text-base leading-relaxed font-semibold">
                    {h.description || "Official Public Holiday in Sri Lanka."}
                  </p>
                  
                  <div className="mt-6 h-1 w-0 bg-gradient-to-r from-blue-500 to-indigo-500 group-hover:w-full transition-all duration-500 rounded-full"></div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-24 bg-white/5 rounded-[3rem] border-2 border-dashed border-white/10">
                <p className="text-slate-400 text-2xl font-medium">No holidays found.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-20 text-center text-slate-600 text-[11px] uppercase tracking-[0.2em] font-bold">
        Data Powered by Calendarific API • Built with React & Tailwind
      </footer>
    </div>
  );
}

export default App;