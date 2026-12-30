import styles from "./DayChart.module.scss";

type DayChartProps = {
  title: string;
  days: { time: number; count: number }[];
  labels: { table: string; day: string; count: string };
};

const format = (time: number, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("fr-FR", { ...options, timeZone: "Africa/Kinshasa" }).format(time);

/** Haut de l'axe : une valeur ronde et paire, pour que la graduation du milieu reste entière. */
function getTop(max: number) {
  let top = 2;
  for (let unit = 1; top < max; unit *= 10) {
    top = [2, 4, 10, 20].map((step) => step * unit).find((step) => step >= max) ?? top;
  }
  return top;
}

export function DayChart({ title, days, labels }: DayChartProps) {
  const max = Math.max(...days.map((day) => day.count));
  const top = getTop(max);
  const peak = max > 0 ? days.findIndex((day) => day.count === max) : -1;

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.title}>{title}</figcaption>

      <div className={styles.chart} aria-hidden="true">
        <div className={styles.ticks}>
          {[top, top / 2, 0].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className={styles.plot}>
          {days.map((day, index) => (
            <div key={day.time} className={styles.day}>
              {day.count > 0 ? (
                <span className={styles.bar} style={{ height: `${(day.count / top) * 100}%` }}>
                  {index === peak ? <span className={styles.peak}>{day.count}</span> : null}
                </span>
              ) : null}
              <span
                className={styles.tooltip}
                data-side={index < 10 ? "start" : index > days.length - 11 ? "end" : undefined}
              >
                <strong>{day.count}</strong> {format(day.time, { weekday: "long", day: "numeric", month: "long" })}
              </span>
            </div>
          ))}
        </div>
        <div className={styles.dates}>
          <span>{format(days[0].time, { day: "numeric", month: "long" })}</span>
          <span>{format(days[days.length - 1].time, { day: "numeric", month: "long" })}</span>
        </div>
      </div>

      <details className={styles.details}>
        <summary>{labels.table}</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">{labels.day}</th>
              <th scope="col">{labels.count}</th>
            </tr>
          </thead>
          <tbody>
            {[...days].reverse().map((day) => (
              <tr key={day.time}>
                <td>{format(day.time, { day: "numeric", month: "long", year: "numeric" })}</td>
                <td>{day.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
