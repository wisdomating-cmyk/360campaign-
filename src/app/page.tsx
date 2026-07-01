'use client'

import { useState, useCallback } from 'react'
import { Header } from '@/components/Header'
import { Landing } from '@/components/Landing'
import { Intake } from '@/components/Intake'
import { Quiz } from '@/components/Quiz'
import { Loading } from '@/components/Loading'
import { Results } from '@/components/Results'
import { AssessmentType, IntakeData, Question, buildQuestions } from '@/data/assessment'

type Screen = 'landing' | 'intake' | 'quiz' | 'loading' | 'results'

const DEFAULT_INTAKE: IntakeData = {
  name: '',
  role: '',
  brand: '',
  industry: '',
  stage: '',
  goal: '',
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [assessmentType, setAssessmentType] = useState<AssessmentType>('quick')
  const [intake, setIntake] = useState<IntakeData>(DEFAULT_INTAKE)
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [currentQ, setCurrentQ] = useState(0)

  const goTo = (s: Screen) => {
    setScreen(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStart = (type: AssessmentType) => {
    setAssessmentType(type)
    goTo('intake')
  }

  const handleIntakeSubmit = () => {
    const qs = buildQuestions(assessmentType)
    setQuestions(qs)
    setAnswers({})
    setCurrentQ(0)
    goTo('quiz')
  }

  const handleSelect = (optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [currentQ]: optionIdx }))
  }

  const handleNext = () => {
    if (answers[currentQ] === undefined) return
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      goTo('loading')
    }
  }

  const handleQuizBack = () => {
    if (currentQ > 0) {
      setCurrentQ((q) => q - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      goTo('intake')
    }
  }

  const handleLoadingComplete = useCallback(() => {
    goTo('results')
  }, [])

  const handleReset = () => {
    setIntake(DEFAULT_INTAKE)
    setAnswers({})
    setCurrentQ(0)
    setQuestions([])
    goTo('landing')
  }

  return (
    <>
      <Header onLogoClick={handleReset} />
      <main className="pt-14 min-h-screen">
        {screen === 'landing' && <Landing onStart={handleStart} />}
        {screen === 'intake' && (
          <Intake
            data={intake}
            onChange={setIntake}
            onBack={() => goTo('landing')}
            onSubmit={handleIntakeSubmit}
          />
        )}
        {screen === 'quiz' && (
          <Quiz
            questions={questions}
            answers={answers}
            currentQ={currentQ}
            onSelect={handleSelect}
            onNext={handleNext}
            onBack={handleQuizBack}
          />
        )}
        {screen === 'loading' && <Loading onComplete={handleLoadingComplete} />}
        {screen === 'results' && (
          <Results
            questions={questions}
            answers={answers}
            intake={intake}
            onReset={handleReset}
          />
        )}
      </main>
    </>
  )
}
