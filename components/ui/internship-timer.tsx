"use client"

import { useEffect, useState } from "react"

interface TimeRemaining {
  months: number
  days: number
  elapsedMonths: number
}

export function InternshipTimer() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining | null>(null)

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date()

      // Target: next occurrence of October 1 (month 9)
      const targetYear = now.getMonth() < 9 || (now.getMonth() === 9 && now.getDate() <= 1) ? now.getFullYear() : now.getFullYear() + 1
      const target = new Date(targetYear, 9, 1, 0, 0, 0)

      // Calculate elapsed full months since start (optional: keep previous start fixed at Oct 2025)
      const startDate = new Date(2025, 9, 1, 0, 0, 0)
      let elapsedMonths = 0
      if (now > startDate) {
        elapsedMonths = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth())
        if (now.getDate() < startDate.getDate()) elapsedMonths--
        if (elapsedMonths < 0) elapsedMonths = 0
      }

      // Months difference ignoring days
      let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
      // If current day is after target day (1), subtract one month
      if (now.getDate() > target.getDate()) months = Math.max(0, months - 1)

      // Anchor is 'now' advanced by full months
      const anchor = new Date(now)
      anchor.setMonth(anchor.getMonth() + months)
      anchor.setHours(0, 0, 0, 0)

      const dayMs = 1000 * 60 * 60 * 24
      const diffDays = Math.round((target.getTime() - anchor.getTime()) / dayMs)
      const days = Math.max(0, diffDays)

      setTimeRemaining({ months, days, elapsedMonths })
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!timeRemaining) {
    return (
      <div className="text-zinc-600 dark:text-zinc-400 font-semibold">
        Carregando timer...
      </div>
    )
  }

  return (
    <div>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3">
        Tempo decorrido: {timeRemaining.elapsedMonths} {timeRemaining.elapsedMonths === 1 ? "mês" : "meses"}
      </p>
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-xl p-4 border border-orange-200 dark:border-orange-800">
        <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
          <span className="text-zinc-900 dark:text-white font-bold text-lg">
            ⏳ Tempo restante
          </span>
          <div className="flex flex-wrap gap-2">
            <div className="px-3 py-1 bg-gray-100 dark:bg-gray-900/40 rounded-lg">
              <span className="text-black-700 dark:text-black-300 font-bold">
                {timeRemaining.months}
              </span>
              <span className="text-black-600 dark:text-black-400 text-sm ml-1">
                {timeRemaining.months === 1 ? "mês" : "meses"}
              </span>
            </div>
            <div className="px-3 py-1 bg-gray-100 dark:bg-gray-900/40 rounded-lg">
              <span className="text-black-700 dark:text-black-300 font-bold">
                {timeRemaining.days}
              </span>
              <span className="text-black-600 dark:text-black-400 text-sm ml-1">
                {timeRemaining.days === 1 ? "dia" : "dias"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
