export function calculateGrossSalary(dailyRate, weekendRate, weekdayCount, weekendCount, additions, monthlyRate = 0) {
  const weekdaySalary = (Number(dailyRate) || 0) * weekdayCount;
  const weekendSalary = (Number(weekendRate) || 0) * weekendCount;
  const monthly = Number(monthlyRate) || 0;
  const totalAdditions = additions.reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
  return weekdaySalary + weekendSalary + monthly + totalAdditions;
}

export function calculateFees(grossSalary, fees) {
  return fees.map((fee) => ({
    ...fee,
    amount: grossSalary * ((Number(fee.percentage) || 0) / 100),
  }));
}

export function calculateTotalFees(grossSalary, fees) {
  return fees.reduce(
    (sum, fee) => sum + grossSalary * ((Number(fee.percentage) || 0) / 100),
    0
  );
}

/**
 * Check if a day is Saturday (auto-weekend).
 */
export function isSaturday(year, month, day) {
  return new Date(year, month, day).getDay() === 6;
}

/**
 * Split selected work days into weekday vs weekend counts.
 * A day is "weekend" if it's in the explicit weekendDays list.
 */
export function splitDayCounts(selectedDays, weekendDays) {
  let weekday = 0;
  let weekend = 0;
  for (const day of selectedDays) {
    if (weekendDays.includes(day)) weekend++;
    else weekday++;
  }
  return { weekday, weekend };
}
