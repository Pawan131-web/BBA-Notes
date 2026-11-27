// lib/prismaError.js
// Shared helper that maps Prisma known request errors into HTTP errors
// suitable for the central errorHandler ({ error: "message" }).
//
// Handles:
//   - P2002 (unique constraint)       -> 409 naming the conflicting field(s)
//   - P2025 (record not found)        -> 404
//   - P2003 / P2014 / FK / Restrict   -> 409 with a clear message

const INDEX_TO_FIELDS = {
  universities_slug_key: ['slug'],
  subjects_slug_key: ['slug'],
  units_subject_id_unit_number_key: ['unitNumber'],
  users_email_key: ['email'],
  papers_subject_id_category_label_key: ['subjectId', 'category', 'label'],
  paper_pages_paper_id_page_number_key: ['paperId', 'pageNumber'],
}

const COLUMN_TO_FIELD = {
  short_name: 'shortName',
  logo_url: 'logoUrl',
  university_id: 'universityId',
  course_code: 'courseCode',
  credit_hours: 'creditHours',
  internal_marks: 'internalMarks',
  board_marks: 'boardMarks',
  cover_image_url: 'coverImageUrl',
  is_published: 'isPublished',
  subject_id: 'subjectId',
  unit_number: 'unitNumber',
  shared_by: 'sharedBy',
  is_approved: 'isApproved',
  image_url: 'imageUrl',
  video_url: 'videoUrl',
  is_pinned: 'isPinned',
  published_at: 'publishedAt',
  password_hash: 'passwordHash',
  paper_id: 'paperId',
  page_number: 'pageNumber',
  thumb_path: 'thumbPath',
  token_version: 'tokenVersion',
  ref_id: 'refId',
  referrer_host: 'referrerHost',
  visitor_hash: 'visitorHash',
  result_count: 'resultCount',
  publish_at: 'publishAt',
  unit_id: 'unitId',
  entity_id: 'entityId',
}

function toFieldName(raw) {
  const cleaned = String(raw).replace(/^"|"$/g, '').trim()
  return COLUMN_TO_FIELD[cleaned] ?? cleaned
}

function extractUniqueFields(err) {
  const meta = err.meta ?? {}
  const adapterConstraint = meta.driverAdapterError?.cause?.constraint

  if (Array.isArray(meta.target) && meta.target.length > 0) {
    return meta.target.map(toFieldName)
  }

  if (typeof meta.target === 'string' && meta.target.trim()) {
    if (INDEX_TO_FIELDS[meta.target]) return INDEX_TO_FIELDS[meta.target]
    return [toFieldName(meta.target)]
  }

  if (Array.isArray(adapterConstraint?.fields) && adapterConstraint.fields.length > 0) {
    return adapterConstraint.fields.map(toFieldName)
  }

  if (typeof adapterConstraint?.index === 'string') {
    if (INDEX_TO_FIELDS[adapterConstraint.index]) {
      return INDEX_TO_FIELDS[adapterConstraint.index]
    }
    const stripped = adapterConstraint.index
      .replace(/^[a-z]+_/, '')
      .replace(/_(key|idx|unique)$/, '')
    if (stripped) return [toFieldName(stripped)]
  }

  return []
}

function extractForeignKeyHint(err) {
  const meta = err.meta ?? {}
  const adapterCause = meta.driverAdapterError?.cause
  const constraintIndex = adapterCause?.constraint?.index ?? ''
  const constraintFields = Array.isArray(adapterCause?.constraint?.fields)
    ? adapterCause.constraint.fields.join(',')
    : ''
  const fieldName = typeof meta.field_name === 'string' ? meta.field_name : ''
  const modelName = typeof meta.modelName === 'string' ? meta.modelName : ''

  return {
    kind: adapterCause?.kind ?? '',
    combined: `${modelName} ${fieldName} ${constraintIndex} ${constraintFields}`.toLowerCase(),
    modelName,
  }
}

function createHttpError(status, message) {
  const httpErr = new Error(message)
  httpErr.status = status
  return httpErr
}

/**
 * Maps a Prisma error to an Error with `.status` set.
 * Non-Prisma errors are returned untouched.
 *
 * @param {unknown} err
 * @returns {any}
 */
export function mapPrismaError(err) {
  if (!err || typeof err !== 'object') return err

  const code = err.code
  const adapterKind = err.meta?.driverAdapterError?.cause?.kind

  // Unique constraint violation -> 409 naming the field
  if (code === 'P2002' || adapterKind === 'UniqueConstraintViolation') {
    const fields = extractUniqueFields(err)

    if (
      fields.includes('unitNumber') ||
      (fields.includes('subjectId') && fields.includes('unitNumber'))
    ) {
      return createHttpError(409, 'A unit with this unitNumber already exists for this subject')
    }

    if (fields.length > 0) {
      return createHttpError(409, `A record with this ${fields.join(', ')} already exists`)
    }

    return createHttpError(409, 'A record with this unique value already exists')
  }

  // Record not found -> 404
  if (code === 'P2025') {
    const model = typeof err.meta?.modelName === 'string' ? err.meta.modelName : null
    return createHttpError(404, model ? `${model} not found` : 'Record not found')
  }

  // Foreign key / restrict violation -> 409 with clear message
  if (
    code === 'P2003' ||
    code === 'P2014' ||
    adapterKind === 'ForeignKeyConstraintViolation' ||
    adapterKind === 'RestrictViolation'
  ) {
    const { kind, combined, modelName } = extractForeignKeyHint(err)

    if (
      kind === 'RestrictViolation' ||
      modelName === 'University' ||
      combined.includes('subjects_university_id_fkey')
    ) {
      if (modelName === 'Subject') {
        return createHttpError(409, 'Referenced university does not exist')
      }
      return createHttpError(409, 'Cannot delete this university because it still has subjects')
    }

    if (combined.includes('university')) {
      return createHttpError(409, 'Referenced university does not exist or still has related subjects')
    }

    if (combined.includes('subject')) {
      return createHttpError(409, 'Referenced subject does not exist or still has related records')
    }

    return createHttpError(409, 'Cannot complete this operation due to a related record constraint')
  }

  return err
}
