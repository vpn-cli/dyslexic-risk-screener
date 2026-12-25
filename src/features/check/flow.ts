import { createContext, use } from 'react'

/** Only `going` lets clocks run and sounds play. `settings` still shows the task, behind the dialog. */
export type Flow = 'going' | 'settings' | 'paused'

export const FlowContext = createContext<Flow>('going')
export const useFlow = () => use(FlowContext)
