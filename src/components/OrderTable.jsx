import { CalendarDays, Hash, UserRound, Wallet } from 'lucide-react'

const formatAmount = (amount) => new Intl.NumberFormat('ar-YE').format(amount)
const formatDate = (date) => new Intl.DateTimeFormat('ar-YE', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T00:00:00`))

function StatusBadge({ status }) {
  const statusClass = status === 'جديد' ? 'new' : status === 'في الطريق' ? 'transit' : 'delivered'
  return <span className={`status-badge ${statusClass}`}><span className="status-dot" />{status}</span>
}

export default function OrderTable({ orders }) {
  return (
    <div className="orders-list">
      <div className="orders-head" aria-hidden="true">
        <span><Hash size={15} /> رقم الطلب</span>
        <span><UserRound size={15} /> الزبون</span>
        <span><Wallet size={15} /> المبلغ</span>
        <span><CalendarDays size={15} /> التاريخ</span>
        <span>الحالة</span>
      </div>
      {orders.map((order) => (
        <article className="order-row" key={order.id}>
          <span className="order-id" data-label="رقم الطلب">{order.id}</span>
          <span className="customer-name" data-label="الزبون">{order.customer}</span>
          <span className="order-amount" data-label="المبلغ">{formatAmount(order.amount)} <small>ر.ي</small></span>
          <span className="order-date" data-label="التاريخ">{formatDate(order.date)}</span>
          <span className="order-status" data-label="الحالة"><StatusBadge status={order.status} /></span>
        </article>
      ))}
    </div>
  )
}
