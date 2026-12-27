import { useSyncExternalStore } from 'react'
import { TAX_FREE_UNTIL } from '../data/taxIntake'

const subscribe = () => () => {}

/** True until the free setup files end. The prerendered page always says true, then the visitor's clock decides. */
export const useTaxFilesFree = () =>
  useSyncExternalStore(subscribe, () => Date.now() < Date.parse(TAX_FREE_UNTIL), () => true)
