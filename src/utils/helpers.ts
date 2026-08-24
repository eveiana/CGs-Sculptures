export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isEnded: boolean;
  formattedShort: string;
}

export function calculateTimeRemaining(endTimeISO: string): TimeRemaining {
  const total = Date.parse(endTimeISO) - Date.now();
  
  if (total <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isEnded: true,
      formattedShort: 'Ended',
    };
  }

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  let formattedShort = '';
  if (days > 0) {
    formattedShort = `${days}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    formattedShort = `${hours}h ${minutes}m ${seconds}s`;
  } else {
    formattedShort = `${minutes}m ${seconds}s`;
  }

  return {
    days,
    hours,
    minutes,
    seconds,
    isEnded: false,
    formattedShort,
  };
}

export function formatCurrency(amount: number): string {
  const formatted = Math.round(amount || 0).toLocaleString('en-KE');
  return `KSh ${formatted}`;
}

export function getNextMinBid(currentBid: number): number {
  if (currentBid < 50000) return currentBid + 2500;
  if (currentBid < 200000) return currentBid + 5000;
  if (currentBid < 500000) return currentBid + 10000;
  return currentBid + 25000;
}
