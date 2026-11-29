import { ArrowDownWideNarrow, Search } from 'lucide-react'

export default function OrderFilters({ query, onQueryChange, sort, onSortChange, count }) {
  return (
    <section className="filters" aria-label="البحث والترتيب">
      <label className="search-box">
        <Search size={19} aria-hidden="true" />
        <span className="sr-only">ابحث باسم الزبون</span>
        <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="ابحث باسم الزبون..." type="search" />
        {query && <button type="button" className="clear-search" onClick={() => onQueryChange('')} aria-label="مسح البحث">×</button>}
      </label>
      <label className="sort-box">
        <ArrowDownWideNarrow size={18} aria-hidden="true" />
        <span className="sr-only">ترتيب الطلبات</span>
        <select value={sort} onChange={(event) => onSortChange(event.target.value)}>
          <option value="date-desc">الأحدث أولاً</option>
          <option value="date-asc">الأقدم أولاً</option>
          <option value="amount-desc">المبلغ: الأعلى أولاً</option>
          <option value="amount-asc">المبلغ: الأقل أولاً</option>
        </select>
      </label>
      {count !== null && <span className="results-count">{count} طلب</span>}
    </section>
  )
}
