// Calculate the total sum of all base stats
export default function calculateTotalStats(
  total: number,
  stat: { base_stat: number },
) {
  return total + stat.base_stat;
}
