import { lessons } from './lessons'
import { stroop, search, signal, change, review } from './labs'

import { mountChapter } from '../src/reader'

const labs = [stroop, search, signal, change, review]
const symbols = ['scan-eye', 'search', 'audio-lines', 'blend', 'brain']
mountChapter({ lessons, labs, symbols, key: 'attention' })
