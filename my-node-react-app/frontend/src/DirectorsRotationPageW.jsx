import React, { useState, useEffect } from 'react';

const DirectorsRotationPageW = () => {
  const [directors, setDirectors] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [rotation2025, setRotation2025] = useState([]);
  const [rotation2026, setRotation2026] = useState([]);
  const [weightedDirectors, setWeightedDirectors] = useState([]);
  const [summaryData, setSummaryData] = useState([]);
  const [sortConfig, setSortConfig] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Custom styles
  const customStyles = `
    .table-container {
      overflow-x: auto;
    }
    .table-container::-webkit-scrollbar {
      height: 8px;
    }
    .table-container::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    .table-container::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 10px;
    }
    .table-container::-webkit-scrollbar-thumb:hover {
      background: #555;
    }
    .sortable-th {
      cursor: pointer;
      user-select: none;
    }
    .sortable-th:hover {
      background-color: #f3f4f6;
    }
  `;

  // Utility functions
  const getLastName = (fullName) => {
    if (!fullName) return '';
    const parts = fullName.trim().split(' ');
    return parts[parts.length - 1];
  };

  const getDirectorColor = (directorName) => {
    const colors = [
      '#fef3c7', '#fde68a', '#fed7aa', '#fecaca', '#f3e8ff', '#e9d5ff', '#ddd6fe',
      '#c7d2fe', '#bfdbfe', '#a7f3d0', '#bbf7d0', '#d9f99d', '#fde047', '#fdba74',
      '#fb7185', '#c084fc', '#818cf8', '#60a5fa', '#34d399', '#84cc16', '#eab308'
    ];
    
    const directorColorMap = {
      "Judy Banh": colors[0], "Marie Bylund": colors[1], "Shawn Cheney": colors[2],
      "Jessica Cipro": colors[3], "Paul Ciuc": colors[4], "Jessica Dryjowicz": colors[5],
      "Shannon Duncan": colors[6], "Steve Eddington": colors[7], "Christine Fallon": colors[8],
      "Billy Guen": colors[9], "Mark Hourigan": colors[10], "David Leary": colors[11],
      "Brian Maurer": colors[12], "Shira Rockowitz": colors[13], "Bassem Samuel": colors[14],
      "Abhishek Sardana": colors[15], "Michael Sperling": colors[16], "Patrick Jean": colors[17],
      "Frank Thayer": colors[18], "Brian Venditelli": colors[19], "Mitchell Wolf": colors[20]
    };
    
    return directorColorMap[directorName] || '#f3f4f6';
  };

  const createWeightedDirectorList = (directors, rotationData) => {
    const directorInfo = {};

    directors.forEach(director => {
      directorInfo[director.name] = { weight: 0, holidayWeight: 0 };
    });

    rotationData.forEach(entry => {
      const directorName = entry.name;
      if (directorInfo[directorName]) {
        directorInfo[directorName].weight += entry.isHoliday ? 2 : 1;
        if (entry.isHoliday) {
          directorInfo[directorName].holidayWeight += 1;
        }
      }
    });

    const processedDirectors = directors.map(director => ({
      ...director,
      weight: directorInfo[director.name] ? directorInfo[director.name].weight : 0,
      holidayWeight: directorInfo[director.name] ? directorInfo[director.name].holidayWeight : 0,
    }));

    processedDirectors.sort((a, b) => {
      if (a.weight !== b.weight) {
        return a.weight - b.weight;
      }
      return getLastName(a.name).localeCompare(getLastName(b.name));
    });

    return processedDirectors;
  };

  const generateRotation = (startDate, sortedDirectors, holidaysData) => {
    const rotation = [];
    let currentDate = new Date(startDate);
    currentDate.setHours(8, 0, 0, 0);

    const rotationSlots = [];
    for (let i = 0; i < 52; i++) {
      const start = new Date(currentDate);
      let end = new Date(currentDate);
      end.setDate(end.getDate() + 6);
      end.setHours(23, 59, 59, 999);

      const thursdayAfterEnd = new Date(end);
      thursdayAfterEnd.setDate(thursdayAfterEnd.getDate() + 1);
      thursdayAfterEnd.setHours(12, 0, 0, 0);
      
      let isThursdayHoliday = false;
      holidaysData.forEach(holiday => {
        const holidayDate = new Date(holiday.date + 'T12:00:00');
        if (holidayDate.getTime() === thursdayAfterEnd.getTime()) {
          isThursdayHoliday = true;
        }
      });

      if (isThursdayHoliday) {
        end.setDate(end.getDate() - 1);
      }

      let holidayInfo = { isHoliday: false, name: '' };
      holidaysData.forEach(holiday => {
        const holidayDate = new Date(holiday.date + 'T12:00:00');
        if (holidayDate >= start && holidayDate <= end) {
          holidayInfo = { isHoliday: true, name: holiday.name };
        }
      });

      const formatDate = (date) => date.toISOString().split('T')[0];
      
      rotationSlots.push({
        week: i + 1,
        startDate: formatDate(start),
        endDate: formatDate(end),
        isHoliday: holidayInfo.isHoliday,
        holidayName: holidayInfo.name,
        director: null
      });

      if (isThursdayHoliday) {
        currentDate = new Date(end);
        currentDate.setDate(currentDate.getDate() + 1);
      } else {
        currentDate.setDate(currentDate.getDate() + 7);
      }
    }

    const holidayDirectorQueue = [...sortedDirectors].sort((a, b) => {
      if (a.holidayWeight !== b.holidayWeight) {
        return a.holidayWeight - b.holidayWeight;
      }
      return getLastName(b.name).localeCompare(getLastName(a.name));
    });

    const assignedDirectors = new Set();
    let holidayIndex = 0;

    rotationSlots.forEach(slot => {
      if (slot.isHoliday) {
        const director = holidayDirectorQueue[holidayIndex % holidayDirectorQueue.length];
        slot.director = director.name;
        assignedDirectors.add(director.name);
        holidayIndex++;
      }
    });

    const nonHolidayDirectors = sortedDirectors.filter(director => !assignedDirectors.has(director.name));
    const regularDirectorQueue = [...nonHolidayDirectors, ...sortedDirectors];
    
    let regularIndex = 0;

    const violates12WeekRule = (targetWeek, directorName, slots) => {
      for (let i = 0; i < slots.length; i++) {
        if (slots[i].director === directorName && slots[i].week !== targetWeek) {
          const weekDiff = Math.abs(slots[i].week - targetWeek);
          if (weekDiff <= 12) {
            return true;
          }
        }
      }
      return false;
    };

    rotationSlots.forEach(slot => {
      if (!slot.isHoliday) {
        let director;
        let attempts = 0;
        const maxAttempts = regularDirectorQueue.length * 2;

        do {
          director = regularDirectorQueue[regularIndex % regularDirectorQueue.length];
          regularIndex++;
          attempts++;

          if (attempts >= maxAttempts) {
            console.warn(`Could not find suitable director for week ${slot.week}, assigning ${director.name} anyway`);
            break;
          }
        } while (violates12WeekRule(slot.week, director.name, rotationSlots) && attempts < maxAttempts);

        slot.director = director.name;
      }
    });

    return rotationSlots.map(slot => ({
      week: slot.week,
      startDate: slot.startDate,
      endDate: slot.endDate,
      director: slot.director,
      isHoliday: slot.isHoliday ? 'Yes' : '',
      holidayName: slot.holidayName
    }));
  };

  const generateSummaryTable = (rotation2026) => {
    const summaryMap = {};

    directors.forEach(dir => {
      summaryMap[dir.name] = {
        name: dir.name,
        regular: 0,
        holiday: 0,
        total: 0
      };
    });

    rotation2026.forEach(week => {
      if (summaryMap[week.director]) {
        if (week.isHoliday === 'Yes') {
          summaryMap[week.director].holiday++;
        } else {
          summaryMap[week.director].regular++;
        }
        summaryMap[week.director].total++;
      }
    });

    return Object.values(summaryMap);
  };

  // Fetch data and initialize
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [directorsRes, holidaysRes, rotation_2025] = await Promise.all([
          fetch('http://localhost:5000/api/directors').then(res => {
            if (!res.ok) throw new Error('Failed to load directors');
            return res.json();
          }),
          fetch('http://localhost:5000/api/holidays5').then(res => {
            if (!res.ok) throw new Error('Failed to load holidays');
            return res.json();
          }),
          fetch('http://localhost:5000/api/rotation_2025').then(res => {
            if (!res.ok) throw new Error('Failed to load rotation data');
            return res.json();
          })
        ]);

        setDirectors(directorsRes);
        setHolidays(holidaysRes);
        setRotation2025(rotation_2025);

        // Process data
        const weighted = createWeightedDirectorList(directorsRes, rotation_2025);
        setWeightedDirectors(weighted);

        // Generate 2026 rotation
        const startDate = new Date('2026-01-01T08:00:00');
        const rotation2026Data = generateRotation(startDate, weighted, holidaysRes);
        setRotation2026(rotation2026Data);

        // Generate summary
        //const summary = generateSummaryTable(rotation2026Data);
        setSummaryData(generateSummaryTable(rotation2026Data));

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Sorting functionality
  const handleSort = (tableKey, columnKey, dataType) => {
    const currentSort = sortConfig[tableKey];
    let direction = 'asc';
    
    if (currentSort?.key === columnKey && currentSort?.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({
      ...sortConfig,
      [tableKey]: { key: columnKey, direction, dataType }
    });
  };

  const getSortedData = (data, tableKey) => {
    const config = sortConfig[tableKey];
    if (!config || !config.key) return data;

    return [...data].sort((a, b) => {
      let aVal = a[config.key];
      let bVal = b[config.key];
      let comparison = 0;

      if (config.dataType === 'number') {
        const aNum = parseFloat(aVal) || 0;
        const bNum = parseFloat(bVal) || 0;
        comparison = aNum - bNum;
      } else if (config.dataType === 'date') {
        const aDate = new Date(aVal);
        const bDate = new Date(bVal);
        comparison = aDate - bDate;
      } else {
        if (config.key === 'director' || config.key === 'name') {
          const aLastName = getLastName(aVal);
          const bLastName = getLastName(bVal);
          comparison = aLastName.localeCompare(bLastName);
        } else {
          comparison = aVal.localeCompare(bVal);
        }
      }

      return config.direction === 'asc' ? comparison : -comparison;
    });
  };

  const getSortIndicator = (tableKey, columnKey) => {
    const config = sortConfig[tableKey];
    if (config?.key === columnKey) {
      return config.direction === 'asc' ? ' ↑' : ' ↓';
    }
    return '';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl font-semibold text-gray-600">Loading rotation data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl font-semibold text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <>
      <style>{customStyles}</style>
      <div className="bg-gray-50 p-4 md:p-8">
      <div className="max-w-8xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">Director Rotation Management</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          {/* Main Rotation Schedule */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-blue-600">
              <h2 className="text-xl font-semibold text-white">Director Rotation Schedule 2026</h2>
            </div>
            <div className="table-container">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('rotation', 'week', 'number')}
                    >
                      Week{getSortIndicator('rotation', 'week')}
                    </th>
                    <th 
                      className=" px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      
                    >
                      Start Date{getSortIndicator('rotation', 'startDate')}
                    </th>
                    <th 
                      className=" px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      
                    >
                      End Date{getSortIndicator('rotation', 'endDate')}
                    </th>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('rotation', 'director', 'string')}
                    >
                      Director{getSortIndicator('rotation', 'director')}
                    </th>
                    <th className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    onClick={() => handleSort('rotation', 'isHoliday', 'string')}>
                      Holiday?{getSortIndicator('rotation', 'isHoliday')}
                    </th>
                    <th className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    onClick={() => handleSort('rotation', 'holidayName', 'string')}>
                      Holiday Name{getSortIndicator('rotation', 'holidayName')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {getSortedData(rotation2026, 'rotation').map((item, index) => (
                    <tr 
                      key={index}
                      className={index % 2 === 0 ? 'bg-gray-50' : ''}
                      style={{ backgroundColor: getDirectorColor(item.director) }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.week}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.startDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.endDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{item.director}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.isHoliday}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.holidayName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Director Weights */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-green-600">
              <h2 className="text-xl font-semibold text-white">Director List (2025)</h2>
            </div>
            <div className="table-container">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('weights', 'name', 'string')}
                    >
                      Director{getSortIndicator('weights', 'name')}
                    </th>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('weights', 'weight', 'number')}
                    >
                      Weight{getSortIndicator('weights', 'weight')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {getSortedData(weightedDirectors, 'weights').map((item, index) => (
                    <tr 
                      key={index}
                      className={index % 2 === 0 ? '' : 'bg-gray-50'}
                      style={{ backgroundColor: getDirectorColor(item.name) }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Holiday Weights */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-purple-600">
              <h2 className="text-xl font-semibold text-white">Director Holiday List (2025)</h2>
            </div>
            <div className="table-container">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('holiday-weights', 'name', 'string')}
                    >
                      Director{getSortIndicator('holiday-weights', 'name')}
                    </th>
                    <th 
                      className="sortable-th px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      onClick={() => handleSort('holiday-weights', 'holidayWeight', 'number')}
                    >
                      Holiday Weight{getSortIndicator('holiday-weights', 'holidayWeight')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {(() => {
                    // First apply the default sorting (holiday weight ascending, then last name Z to A)
                    const defaultSorted = [...weightedDirectors].sort((a, b) => {
                      if (a.holidayWeight !== b.holidayWeight) {
                        return a.holidayWeight - b.holidayWeight; // Sort by holiday weight first (ascending)
                      }
                      return getLastName(b.name).localeCompare(getLastName(a.name)); // Then Z to A (reverse alphabetical)
                    });
                    
                    // Then apply any user-selected sorting on top
                    return getSortedData(defaultSorted, 'holiday-weights');
                  })().map((item, index) => (
                    <tr 
                      key={index}
                      className={index % 2 === 0 ? '' : 'bg-gray-50'}
                      style={{ backgroundColor: getDirectorColor(item.name) }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.holidayWeight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="p-4 bg-indigo-600">
            <h2 className="text-xl font-semibold text-white">2026 Assignment Summary</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('summary', 'name', 'string')}
                  >
                    Director{getSortIndicator('summary', 'name')}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('summary', 'regular', 'number')}
                  >
                    Regular Assignments{getSortIndicator('summary', 'regular')}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('summary', 'holiday', 'number')}
                  >
                    Holiday Assignments{getSortIndicator('summary', 'holiday')}
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('summary', 'total', 'number')}
                  >
                    Total Assignments{getSortIndicator('summary', 'total')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {getSortedData(summaryData, 'summary').map((item, index) => (
                  <tr 
                    key={index}
                    className={index % 2 === 0 ? '' : 'bg-gray-50'}
                    style={{ backgroundColor: getDirectorColor(item.name) }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.regular}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.holiday}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <p className="text-gray-600">This is a template for director rotation scheduling. The tables show the weekly rotation schedule, director weights, and holiday weights.</p>
          <p className="text-gray-500 text-sm mt-2">Last updated: January 2026</p>
        </div>
      </div>
    </div></>
  );
};

export default DirectorsRotationPageW;