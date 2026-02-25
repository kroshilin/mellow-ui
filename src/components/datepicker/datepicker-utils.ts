export interface CalendarDay {
  date: Date
  day: number
  currentMonth: boolean
  today: boolean
  disabled: boolean
}

export interface DatepickerPreset {
  label: string
  getValue: () => { start: string; end: string }
}

export function parseISO(value: string): Date | null {
  if (!value) return null
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return null
  const [, y, m, d] = match
  const date = new Date(Number(y), Number(m) - 1, Number(d))
  if (isNaN(date.getTime())) return null
  return date
}

export function formatISO(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isBefore(a: Date, b: Date): boolean {
  return stripTime(a).getTime() < stripTime(b).getTime()
}

export function isAfter(a: Date, b: Date): boolean {
  return stripTime(a).getTime() > stripTime(b).getTime()
}

export function isBetween(date: Date, start: Date, end: Date): boolean {
  const t = stripTime(date).getTime()
  const s = stripTime(start).getTime()
  const e = stripTime(end).getTime()
  const min = Math.min(s, e)
  const max = Math.max(s, e)
  return t >= min && t <= max
}

export function stripTime(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addMonths(date: Date, months: number): Date {
  const result = new Date(date.getFullYear(), date.getMonth() + months, 1)
  return result
}

export function addYears(date: Date, years: number): Date {
  return new Date(date.getFullYear() + years, date.getMonth(), 1)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function getCalendarGrid(
  viewDate: Date,
  weekStart: 0 | 1,
  minDate: Date | null,
  maxDate: Date | null,
): CalendarDay[] {
  const today = stripTime(new Date())
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  const firstDay = new Date(year, month, 1)
  let dayOfWeek = firstDay.getDay() - weekStart
  if (dayOfWeek < 0) dayOfWeek += 7

  const gridStart = new Date(year, month, 1 - dayOfWeek)
  const days: CalendarDay[] = []

  for (let i = 0; i < 42; i++) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i)
    const isCurrentMonth = date.getMonth() === month
    const isDisabled =
      (minDate !== null && isBefore(date, minDate)) ||
      (maxDate !== null && isAfter(date, maxDate))

    days.push({
      date,
      day: date.getDate(),
      currentMonth: isCurrentMonth,
      today: isSameDay(date, today),
      disabled: isDisabled,
    })
  }

  return days
}

export function getWeekdayNames(locale: string, weekStart: 0 | 1): string[] {
  const base = new Date(2024, 0, weekStart === 0 ? 7 : 1) // Sun Jan 7 or Mon Jan 1
  const names: string[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i)
    names.push(d.toLocaleDateString(locale, { weekday: 'short' }).slice(0, 2))
  }
  return names
}

export function getMonthNames(locale: string): string[] {
  const names: string[] = []
  for (let i = 0; i < 12; i++) {
    names.push(new Date(2024, i, 1).toLocaleDateString(locale, { month: 'long' }))
  }
  return names
}

export function getMonthName(locale: string, month: number): string {
  return new Date(2024, month, 1).toLocaleDateString(locale, { month: 'long' })
}

export function getYearsGrid(centerYear: number): number[] {
  const start = centerYear - 7
  const years: number[] = []
  for (let i = 0; i < 15; i++) {
    years.push(start + i)
  }
  return years
}

export function getDefaultPresets(locale: string): DatepickerPreset[] {
  const today = stripTime(new Date())
  const currentMonthName = getMonthName(locale, today.getMonth())
  const prevMonthDate = addMonths(today, -1)
  const prevMonthName = getMonthName(locale, prevMonthDate.getMonth())

  return [
    {
      label: 'Today',
      getValue: () => {
        const t = stripTime(new Date())
        const iso = formatISO(t)
        return { start: iso, end: iso }
      },
    },
    {
      label: 'Last 7 days',
      getValue: () => {
        const t = stripTime(new Date())
        const start = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 6)
        return { start: formatISO(start), end: formatISO(t) }
      },
    },
    {
      label: 'Last 30 days',
      getValue: () => {
        const t = stripTime(new Date())
        const start = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 29)
        return { start: formatISO(start), end: formatISO(t) }
      },
    },
    {
      label: 'Last 60 days',
      getValue: () => {
        const t = stripTime(new Date())
        const start = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 59)
        return { start: formatISO(start), end: formatISO(t) }
      },
    },
    {
      label: 'Last 90 days',
      getValue: () => {
        const t = stripTime(new Date())
        const start = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 89)
        return { start: formatISO(start), end: formatISO(t) }
      },
    },
    {
      label: currentMonthName,
      getValue: () => {
        const t = stripTime(new Date())
        const s = startOfMonth(t)
        const e = endOfMonth(t)
        return { start: formatISO(s), end: formatISO(e) }
      },
    },
    {
      label: prevMonthName,
      getValue: () => {
        const t = stripTime(new Date())
        const pm = addMonths(t, -1)
        const s = startOfMonth(pm)
        const e = endOfMonth(pm)
        return { start: formatISO(s), end: formatISO(e) }
      },
    },
  ]
}

export function parseRangeValue(value: string): { start: Date | null; end: Date | null } {
  if (!value.includes('/')) {
    return { start: parseISO(value), end: null }
  }
  const [startStr, endStr] = value.split('/')
  return { start: parseISO(startStr), end: parseISO(endStr) }
}

export function orderDates(a: Date, b: Date): [Date, Date] {
  return isBefore(a, b) ? [a, b] : [b, a]
}
