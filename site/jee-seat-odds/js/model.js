export function seatOdds(years, { extraSeatsPct = 0 } = {}) {
  return years.map((y) => {
    const seats = Math.round(y.iit_seats * (1 + extraSeatsPct));
    const applicants = y.applicants_k * 1000;
    const pct = (seats / applicants) * 100;
    const oneIn = applicants / seats;
    return { ...y, seats, applicants, pct, oneIn };
  });
}
