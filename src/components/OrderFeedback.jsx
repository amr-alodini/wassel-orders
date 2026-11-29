import { AlertCircle, RotateCw, Search } from 'lucide-react'

export default function OrderFeedback({ kind, onRetry, onClearSearch, query = '' }) {
  if (kind === 'searching') {
    return (
      <div className="searching-message" role="status" aria-atomic="true">
        <span className="spinner" aria-hidden="true" />
        <span>جاري البحث عن الطلبات...</span>
      </div>
    )
  }

  const isLoading = kind === 'loading'
  const isError = kind === 'error'
  const title = isLoading
    ? 'جارٍ تحميل الطلبات'
    : isError
      ? 'تعذّر تحميل الطلبات'
      : query
        ? 'لا توجد نتائج مطابقة لبحثك'
        : 'لا توجد طلبات حتى الآن'
  const description = isLoading
    ? 'نجهّز قائمة الطلبات الآن، وستظهر هنا بعد لحظات.'
    : isError
      ? 'لم نتمكن من جلب القائمة. تحقق من اتصالك ثم حاول مرة أخرى.'
      : query
        ? `لا توجد طلبات باسم «${query}». جرّب اسمًا آخر أو امسح البحث.`
        : 'ستظهر الطلبات هنا عند توفرها.'

  return (
    <div className={`state-message ${kind}-state`} role={isError ? 'alert' : 'status'}>
      <div className="state-icon" aria-hidden="true">
        {isLoading ? <span className="spinner" /> : isError ? <AlertCircle size={27} /> : <Search size={27} />}
      </div>
      <div className="state-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      {isError && (
        <button type="button" className="retry-button" onClick={onRetry}>
          <RotateCw size={16} aria-hidden="true" />
          إعادة المحاولة
        </button>
      )}
      {!isLoading && !isError && query && (
        <button type="button" className="clear-results-button" onClick={onClearSearch}>
          مسح البحث وعرض جميع الطلبات
        </button>
      )}
    </div>
  )
}
