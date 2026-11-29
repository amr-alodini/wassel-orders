import { useEffect, useMemo, useState, useTransition } from 'react'
import { Box, Truck } from 'lucide-react'
import OrderFeedback from './components/OrderFeedback.jsx'
import OrderFilters from './components/OrderFilters.jsx'
import OrderTable from './components/OrderTable.jsx'

export default function App() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [isSearching, startSearchTransition] = useTransition()
  const [sort, setSort] = useState('date-desc')

  async function loadOrders() {
    setLoading(true)
    setError(false)
    try {
      const response = await fetch('/orders.json')
      if (!response.ok) throw new Error('تعذر تحميل الطلبات')
      const data = await response.json()
      if (!Array.isArray(data.orders)) throw new Error('بيانات الطلبات غير صالحة')
      setOrders(data.orders)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadOrders() }, [])

  function handleSearchChange(value) {
    setSearchInput(value)
    startSearchTransition(() => setQuery(value))
  }

  const visibleOrders = useMemo(() => {
    const filtered = orders.filter((order) => order.customer.toLocaleLowerCase('ar').includes(query.trim().toLocaleLowerCase('ar')))
    return filtered.sort((a, b) => {
      if (sort === 'date-asc') return a.created_at.localeCompare(b.created_at)
      if (sort === 'amount-desc') return b.total - a.total
      if (sort === 'amount-asc') return a.total - b.total
      return b.created_at.localeCompare(a.created_at)
    })
  }, [orders, query, sort])

  return (
    <main className="app-shell" dir="rtl">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true"><Truck size={23} strokeWidth={2.1} /></div>
          <div><div className="brand-name">وصّل<span className="brand-period">.</span></div><div className="brand-caption">خدمات التوصيل</div></div>
        </div>
        <div className="location-label"><span className="location-dot" /> صنعاء، اليمن</div>
      </header>

      <section className="page-content">
        <div className="page-heading">
          <div className="heading-icon"><Box size={22} /></div>
          <div><p className="eyebrow">إدارة العمليات</p><h1>متابعة الطلبات</h1><p className="page-description">كل طلباتك في مكان واحد، مرتبة وواضحة.</p></div>
        </div>

        <section className="orders-panel" aria-labelledby="orders-title" aria-busy={isSearching}>
          <div className="panel-heading"><div><h2 id="orders-title">الطلبات</h2><p>تابع حالة الطلبات وتفاصيلها</p></div><span className="live-indicator"><span /> قائمة الطلبات</span></div>
          <OrderFilters query={searchInput} onQueryChange={handleSearchChange} sort={sort} onSortChange={setSort} count={isSearching ? null : visibleOrders.length} />
          {loading ? <OrderFeedback kind="loading" /> : error ? <OrderFeedback kind="error" onRetry={loadOrders} /> : isSearching ? <OrderFeedback kind="searching" /> : visibleOrders.length === 0 ? <OrderFeedback kind="empty" query={query.trim()} onClearSearch={() => handleSearchChange('')} /> : <OrderTable orders={visibleOrders} />}
        </section>
        <footer className="page-footer">وصّل <span>·</span> نقرّب طلباتك إليك</footer>
      </section>
    </main>
  )
}
