// src/constants/notices.js
// Single source of truth for notice tags and validation constants.

export const ALLOWED_NOTICE_TAGS = [
  'Exam',
  'Update',
  'Reminder',
  'News',
  'Result',
  'Info',
  'Welcome',
  'Official',
]

export const NOTICE_TAG_SET = new Set(ALLOWED_NOTICE_TAGS)
