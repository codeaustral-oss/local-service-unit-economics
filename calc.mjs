// Route & truck unit economics model for unglamorous, recurring local service businesses.
export const SERVICE_PRESETS = {
  grease_trap: { label: "Grease Trap Pumping", stopsPerDay: 6, revenuePerStop: 325, operatingDays: 22, driverDailyWage: 260, fuelDisposalPerStop: 65, monthlyTruckFixed: 2400, startupCapex: 95000 },
  portable_toilets: { label: "Portable Sanitation Route", stopsPerDay: 24, revenuePerStop: 48, operatingDays: 22, driverDailyWage: 240, fuelDisposalPerStop: 9, monthlyTruckFixed: 2100, startupCapex: 88000 },
  dumpsters: { label: "Roll-Off Dumpster Hauling", stopsPerDay: 5, revenuePerStop: 475, operatingDays: 22, driverDailyWage: 270, fuelDisposalPerStop: 155, monthlyTruckFixed: 3100, startupCapex: 135000 },
  septic: { label: "Septic Tank Pumping", stopsPerDay: 4, revenuePerStop: 495, operatingDays: 21, driverDailyWage: 275, fuelDisposalPerStop: 95, monthlyTruckFixed: 2600, startupCapex: 115000 },
  pressure_wash: { label: "Commercial Pressure Washing", stopsPerDay: 3, revenuePerStop: 540, operatingDays: 20, driverDailyWage: 250, fuelDisposalPerStop: 55, monthlyTruckFixed: 1450, startupCapex: 32000 },
  striping: { label: "Parking Lot Striping", stopsPerDay: 2, revenuePerStop: 980, operatingDays: 18, driverDailyWage: 260, fuelDisposalPerStop: 130, monthlyTruckFixed: 1100, startupCapex: 24000 },
};

export function calculateRouteEconomics({
  stopsPerDay = 6,
  revenuePerStop = 325,
  operatingDays = 22,
  driverDailyWage = 260,
  fuelDisposalPerStop = 65,
  monthlyTruckFixed = 2400,
  monthlyAdminOverhead = 1800,
  startupCapex = 95000,
} = {}) {
  const monthlyStops = stopsPerDay * operatingDays;
  const monthlyRevenue = Math.round(monthlyStops * revenuePerStop);
  const annualRevenue = monthlyRevenue * 12;
  const monthlyLabor = Math.round(driverDailyWage * operatingDays);
  const monthlyVariable = Math.round(monthlyStops * fuelDisposalPerStop);
  const monthlyGrossProfit = monthlyRevenue - monthlyLabor - monthlyVariable;
  const grossMarginPct = monthlyRevenue > 0 ? Number(((monthlyGrossProfit / monthlyRevenue) * 100).toFixed(1)) : 0;
  const monthlyEbitda = monthlyGrossProfit - monthlyTruckFixed - monthlyAdminOverhead;
  const annualEbitda = monthlyEbitda * 12;
  const ebitdaMarginPct = monthlyRevenue > 0 ? Number(((monthlyEbitda / monthlyRevenue) * 100).toFixed(1)) : 0;
  const paybackMonths = monthlyEbitda > 0 ? Number((startupCapex / monthlyEbitda).toFixed(1)) : null;
  const contributionPerStop = revenuePerStop - fuelDisposalPerStop;
  const breakevenStopsPerMonth = contributionPerStop > 0 ? Math.ceil((monthlyLabor + monthlyTruckFixed + monthlyAdminOverhead) / contributionPerStop) : null;

  return {
    monthlyStops,
    monthlyRevenue,
    annualRevenue,
    monthlyGrossProfit,
    grossMarginPct,
    monthlyEbitda,
    annualEbitda,
    ebitdaMarginPct,
    paybackMonths,
    breakevenStopsPerMonth,
  };
}
