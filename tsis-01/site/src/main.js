import './style.css'
import { initI18n } from './i18n.js'
import { initPage } from './ui.js'
import { setupSubjectFilter } from './subjects.js'
import { setupCopyEmail } from './contact.js'

initI18n()
initPage()
setupSubjectFilter()
setupCopyEmail()
