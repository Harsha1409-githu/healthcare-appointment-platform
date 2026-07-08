export class TimeUtil {
  /**
   * Convert HH:mm → minutes
   * Example:
   * 09:30 → 570
   */
  static toMinutes(time: string): number {
    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
  }

  /**
   * Convert minutes → HH:mm
   * Example:
   * 570 → 09:30
   */
  static toTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  }

  /**
   * Add minutes to time
   *
   * 09:00 + 30
   * = 09:30
   */
  static addMinutes(time: string, duration: number): string {
    const total = this.toMinutes(time) + duration;

    return this.toTime(total);
  }

  /**
   * Returns true if first time is before second
   */
  static isBefore(time1: string, time2: string): boolean {
    return this.toMinutes(time1) < this.toMinutes(time2);
  }

  /**
   * Difference in minutes
   */
  static difference(start: string, end: string): number {
    return this.toMinutes(end) - this.toMinutes(start);
  }

  /**
   * Check whether time lies inside a range
   */
  static isBetween(
    time: string,
    start: string,
    end: string,
  ): boolean {
    const value = this.toMinutes(time);

    return (
      value >= this.toMinutes(start) &&
      value < this.toMinutes(end)
    );
  }

  /**
   * Generate continuous time points
   *
   * Example
   *
   * 09:00
   * 17:00
   * 30
   *
   * =>
   *
   * 09:00
   * 09:30
   * 10:00
   * ...
   */
  static generateTimes(
    start: string,
    end: string,
    duration: number,
  ): string[] {
    const times: string[] = [];

    let current = this.toMinutes(start);
    const finish = this.toMinutes(end);

    while (current + duration <= finish) {
      times.push(this.toTime(current));

      current += duration;
    }

    return times;
  }
}