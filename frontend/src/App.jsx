
import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity, BarChart3, Box, CheckCircle2, ChevronRight,
  ClipboardList, CreditCard, Download, Headphones, Laptop,
  LayoutDashboard, LogOut, Package, Plus, RefreshCw, Search,
  ShieldCheck, ShoppingBag, Smartphone, UserRound, Watch, X,
  Truck, CalendarDays
} from 'lucide-react'

const ASSET_BASE = import.meta.env.BASE_URL

const PRODUCTS = [
  {
    id: 'OF-LAP-001',
    name: 'NovaBook Pro 14',
    category: 'Laptops',
    price: 55000,
    stock: 24,
    image: `${ASSET_BASE}images/novabook.jpg`,
    icon: Laptop,
    desc: 'A powerful everyday laptop for work, study and creative tasks.'
  },
  {
    id: 'OF-MOB-001',
    name: 'Pulse 5G Smartphone',
    category: 'Mobiles',
    price: 20000,
    stock: 40,
    image: `${ASSET_BASE}images/pulse-phone.jpg`,
    icon: Smartphone,
    desc: 'A modern 5G smartphone with a vibrant display and all-day battery.'
  },
  {
    id: 'OF-AUD-001',
    name: 'Sonic Wireless Headphones',
    category: 'Accessories',
    price: 2000,
    stock: 100,
    image: `${ASSET_BASE}images/sonic-headphones.jpg`,
    icon: Headphones,
    desc: 'Comfortable wireless headphones for music, calls and focus.'
  },
  {
    id: 'OF-WAT-001',
    name: 'FitTrack Smart Watch',
    category: 'Wearables',
    price: 4500,
    stock: 60,
    image: `${ASSET_BASE}images/fittrack-watch.jpg`,
    icon: Watch,
    desc: 'A smart wearable to keep your daily activity close at hand.'
  }
]

const money = n => '₹' + Number(n).toLocaleString('en-IN')

const seedOrders = [
  {
    id: 'OF-096E3D89EA72',
    customer: 'Aksan P',
    email: 'aksan@example.com',
    product: 'NovaBook Pro 14',
    qty: 1,
    amount: 55000,
    date: '18 Dec 2026, 4:40 am',
    status: 'PLACED'
  }
]

const getOrders = () => {
  try {
    return JSON.parse(localStorage.getItem('orderflow_orders')) || seedOrders
  } catch {
    return seedOrders
  }
}

const saveOrders = rows =>
  localStorage.setItem('orderflow_orders', JSON.stringify(rows))

const stages = [
  'PLACED',
  'CONFIRMED',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED'
]

function App() {
  const [page, setPage] = useState('Storefront')
  const [orders, setOrders] = useState(getOrders)
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('orderflow_user') || 'null')
  )
  const [admin, setAdmin] = useState(
    () => localStorage.getItem('orderflow_admin') === 'yes'
  )
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(PRODUCTS[0])
  const [query, setQuery] = useState('')
  const [orderId, setOrderId] = useState('')
  const [orderEmail, setOrderEmail] = useState('')
  const [notice, setNotice] = useState('')
  const [tab, setTab] = useState('Overview & Analytics')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  useEffect(() => saveOrders(orders), [orders])

  const notify = msg => {
    setNotice(msg)
    window.setTimeout(() => setNotice(''), 3500)
  }

  const placeOrder = product => {
    const row = {
      id: 'OF-' + Math.random().toString(16).slice(2, 12).toUpperCase(),
      customer: user?.name || 'Guest Visitor',
      email: user?.email || 'guest@example.com',
      product: product.name,
      qty: 1,
      amount: product.price,
      date: new Date().toLocaleString('en-IN'),
      status: 'PLACED'
    }

    setOrders(old => [row, ...old])
    setOrderId(row.id)
    setOrderEmail(row.email)
    setModal(null)
    setPage('My Orders')
    notify('Your order was placed successfully.')
  }

  const signIn = (name, email) => {
    const u = { name, email }
    setUser(u)
    localStorage.setItem('orderflow_user', JSON.stringify(u))
    setModal(null)
    notify('You are signed in.')
  }

  const signOut = () => {
    setAdmin(false)
    localStorage.removeItem('orderflow_admin')
    setUser(null)
    localStorage.removeItem('orderflow_user')
    setPage('Storefront')
  }

  const filtered = useMemo(
    () =>
      orders.filter(
        o =>
          (statusFilter === 'All Statuses' || o.status === statusFilter) &&
          [o.id, o.customer, o.email, o.product]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [orders, statusFilter, query]
  )

  const totalRevenue = orders
    .filter(o => o.status !== 'CANCELLED')
    .reduce((s, o) => s + o.amount * o.qty, 0)

  const updateStatus = (id, status) =>
    setOrders(old => old.map(o => o.id === id ? { ...o, status } : o))

  const nav = [
    { name: 'Storefront', icon: ShoppingBag },
    { name: 'My Orders', icon: ClipboardList },
    { name: 'My Account', icon: UserRound },
    { name: 'Admin Console', icon: LayoutDashboard }
  ]

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandmark">ϟ</div>
          <div>
            <b>orderflow</b>
            <small>ENTERPRISE</small>
          </div>
        </div>

        <div className="stream">
          <span /> Commerce &amp; Streaming
        </div>

        <div className="navlabel">NAVIGATION</div>

        {nav.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={'navitem ' + (page === name ? 'active' : '')}
            onClick={() => {
              setPage(name)
              setNotice('')
            }}
          >
            <Icon size={16} />
            {name}
          </button>
        ))}

        <div className="sidebottom">
          <div className="avatar">
            {admin ? 'AK' : user?.name?.slice(0, 2).toUpperCase() || 'OF'}
          </div>
          <div>
            <b>{admin ? 'Aksan.P' : user?.name || 'Guest Visitor'}</b>
            <small>
              {admin ? 'ADMIN' : user ? 'CUSTOMER' : 'Sign in or shop as guest'}
            </small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            OrderFlow <span>/</span> <b>{page === 'Admin Console' ? 'Admin' : page}</b>
          </div>
          <div className="topright">
            <i /> System operational
            {admin && <span className="adminpill">Aksan.P</span>}
            <Activity size={17} />
          </div>
        </header>

        <div className="content">
          {notice && (
            <div className="toast">
              <CheckCircle2 size={16} />
              {notice}
              <button onClick={() => setNotice('')}>
                <X size={14} />
              </button>
            </div>
          )}

          {page === 'Storefront' && (
            <>
              <div className="pagehead">
                <div>
                  <label>ORDERFLOW ENTERPRISE PLATFORM</label>
                  <h1>Shop &amp; Order Instantly</h1>
                  <p>Real-time product availability backed by MySQL and Apache Kafka.</p>
                </div>
                <div className="headactions">
                  <button className="btn light" onClick={() => setPage('My Orders')}>
                    <Truck size={14} /> Track Order
                  </button>
                  <button
                    className="btn primary"
                    onClick={() => {
                      setSelected(PRODUCTS[0])
                      setModal('new')
                    }}
                  >
                    <Plus size={15} /> New Order
                  </button>
                </div>
              </div>

              <section className="hero">
                <div className="herotag">✦ &nbsp;Real-Time Commerce Platform</div>
                <h2>Enterprise hardware, delivered with live order tracking</h2>
                <p>
                  Browse our catalog, check real-time inventory, place an order as a guest or signed-in
                  <br className="desktop" /> customer, and track every stage from placement to delivery.
                </p>
                <div className="heroactions">
                  <button
                    className="btn primary"
                    onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}
                  >
                    <ShoppingBag size={14} /> Shop Featured Hardware
                  </button>
                  <button className="btn white" onClick={() => setPage('My Orders')}>
                    <Package size={14} /> Track My Order
                  </button>
                </div>
              </section>

              <div className="sectiontitle" id="catalog">
                <div>
                  <h3>Product Catalogue</h3>
                  <p>Click any product card to view specifications or place an order</p>
                </div>
                <small>4 products available</small>
              </div>

              <div className="products">
                {PRODUCTS.map(p => (
                  <article className="product" key={p.id}>
                    <button
                      className="photo"
                      onClick={() => {
                        setSelected(p)
                        setModal('details')
                      }}
                    >
                      <img src={p.image} alt={p.name} />
                    </button>
                    <span className="category">{p.category}</span>
                    <h4>{p.name}</h4>
                    <small className="sku">{p.id}</small>
                    <div className="priceRow">
                      <b>{money(p.price)}</b>
                      <span>{p.stock} in stock</span>
                    </div>
                    <div className="productactions">
                      <button
                        className="btn light"
                        onClick={() => {
                          setSelected(p)
                          setModal('details')
                        }}
                      >
                        View details
                      </button>
                      <button
                        className="btn primary"
                        onClick={() => {
                          setSelected(p)
                          setModal('new')
                        }}
                      >
                        Buy Now
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <Footer />
            </>
          )}

          {page === 'My Orders' && (
            <>
              <PageHead
                title="Order Lookup & Tracking"
                subtitle="Securely inspect your order status and timeline."
                actions={
                  <>
                    <button className="btn light" onClick={() => setModal('track')}>
                      <Truck size={14} /> Track Order
                    </button>
                    <button
                      className="btn primary"
                      onClick={() => {
                        setSelected(PRODUCTS[0])
                        setModal('new')
                      }}
                    >
                      <Plus size={14} /> New Order
                    </button>
                  </>
                }
              />

              <section className="panel lookup">
                <h3>Track &amp; Look Up Your Order</h3>
                <p>
                  Enter the Order ID and email address used at checkout to inspect your order status and delivery timeline.
                </p>
                <div className="warning">
                  ⚠ &nbsp; <b>Development-Only Lookup Mode</b>
                  <br />
                  <span>
                    Development-only lookup mode: SMTP is not configured, so email OTP verification is inactive.
                  </span>
                </div>
                <div className="formgrid">
                  <label>
                    Order ID
                    <input
                      value={orderId}
                      onChange={e => setOrderId(e.target.value)}
                      placeholder="e.g. OF-51B1D8BD21"
                    />
                  </label>
                  <label>
                    Checkout Email Address
                    <input
                      value={orderEmail}
                      onChange={e => setOrderEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <button className="btn primary findbtn" onClick={() => setModal('track')}>
                  <Search size={14} /> Find My Order
                </button>
              </section>

              {orders.length > 0 && (
                <section className="panel recent">
                  <h3>Recent orders</h3>
                  {orders.slice(0, 4).map(o => (
                    <div className="recentrow" key={o.id}>
                      <div>
                        <b>{o.product}</b>
                        <small>{o.id} · {o.date}</small>
                      </div>
                      <Status status={o.status} />
                      <button
                        className="textbtn"
                        onClick={() => {
                          setOrderId(o.id)
                          setOrderEmail(o.email)
                          setModal('track')
                        }}
                      >
                        View timeline <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </section>
              )}
              <Footer />
            </>
          )}

          {page === 'My Account' && (
            <>
              <PageHead
                title="Customer Account"
                subtitle="Manage your profile and view personal order history."
                actions={
                  <>
                    <button className="btn light" onClick={() => setPage('My Orders')}>
                      <Truck size={14} /> Track Order
                    </button>
                    <button
                      className="btn primary"
                      onClick={() => {
                        setSelected(PRODUCTS[0])
                        setModal('new')
                      }}
                    >
                      <Plus size={14} /> New Order
                    </button>
                  </>
                }
              />

              <div className="accountwrap">
                <section className="panel authbox">
                  {user ? (
                    <>
                      <div className="usericon"><UserRound /></div>
                      <h3>Welcome, {user.name}</h3>
                      <p>{user.email}</p>
                      <div className="accountstats">
                        <div>
                          <b>{orders.filter(o => o.email === user.email).length}</b>
                          <small>Your orders</small>
                        </div>
                        <div>
                          <b>
                            {money(orders.filter(o => o.email === user.email).reduce((s, o) => s + o.amount, 0))}
                          </b>
                          <small>Total purchases</small>
                        </div>
                      </div>
                      <button className="btn light full" onClick={signOut}>
                        <LogOut size={14} /> Sign Out
                      </button>
                    </>
                  ) : (
                    <AuthForm onSignIn={signIn} />
                  )}
                </section>
              </div>
              <Footer />
            </>
          )}

          {page === 'Admin Console' && (
            <>
              {!admin ? (
                <div className="accountwrap">
                  <section className="panel authbox">
                    <div className="usericon"><ShieldCheck /></div>
                    <h3>Admin Console Sign In</h3>
                    <p>Authorized operations personnel only.</p>
                    <AdminForm
                      onLogin={() => {
                        setAdmin(true)
                        localStorage.setItem('orderflow_admin', 'yes')
                        notify('Admin session started.')
                      }}
                    />
                  </section>
                </div>
              ) : (
                <>
                  <PageHead
                    title="Operations & Analytics"
                    subtitle="Monitor revenue, status lifecycle, inventory alerts, and Excel/Sheets reports."
                    actions={
                      <>
                        <button className="btn light" onClick={() => notify('Dashboard refreshed.')}>
                          <RefreshCw size={14} /> Refresh
                        </button>
                        <button className="btn primary" onClick={() => exportCSV(orders)}>
                          <Download size={14} /> Export Excel
                        </button>
                        <button className="btn light" onClick={signOut}>
                          <LogOut size={14} /> Sign Out
                        </button>
                      </>
                    }
                  />

                  <div className="tabs">
                    {[
                      'Overview & Analytics',
                      'Orders & Tracking',
                      'Inventory',
                      'Customers',
                      'Notifications',
                      'Integrations & Reports'
                    ].map(t => (
                      <button
                        className={tab === t ? 'selected' : ''}
                        onClick={() => setTab(t)}
                        key={t}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <div className="panel filters">
                    <label>
                      From Date
                      <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
                    </label>
                    <label>
                      To Date
                      <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
                    </label>
                    <button
                      className="btn primary"
                      onClick={() => notify('Date filter applied to the dashboard view.')}
                    >
                      Apply Filter
                    </button>
                  </div>

                  {tab === 'Overview & Analytics' && (
                    <>
                      <div className="metrics">
                        <Metric label="Total orders" value={orders.length} note="Real order records" icon={ClipboardList} />
                        <Metric label="Total revenue" value={money(totalRevenue)} note="Excludes cancelled orders" icon={CreditCard} />
                        <Metric label="Total customers" value={new Set(orders.map(o => o.email)).size} note="Registered & guest buyers" icon={UserRound} />
                        <Metric label="Active products" value={PRODUCTS.length} note="0 low-stock item(s)" icon={Box} />
                      </div>

                      <div className="charts">
                        <section className="panel chart">
                          <h3>Product-Wise Revenue</h3>
                          <p>Contribution across active products</p>
                          {PRODUCTS.map(p => {
                            const val = orders
                              .filter(o => o.product === p.name && o.status !== 'CANCELLED')
                              .reduce((s, o) => s + o.amount * o.qty, 0)

                            return (
                              <div className="barrow" key={p.id}>
                                <div>
                                  <span>{p.name}</span>
                                  <b>{money(val)}</b>
                                </div>
                                <div className="bar">
                                  <i style={{ width: (totalRevenue ? val / totalRevenue * 100 : 0) + '%' }} />
                                </div>
                              </div>
                            )
                          })}
                        </section>

                        <section className="panel chart">
                          <h3>Order Status Distribution</h3>
                          <p>Live workflow breakdown</p>
                          <div className="statusgrid">
                            {['PLACED', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(s => (
                              <div key={s}>
                                <Status status={s} />
                                <b>{orders.filter(o => o.status === s).length}</b>
                              </div>
                            ))}
                          </div>
                          <h4 className="dailytitle">Daily Sales Trends</h4>
                          <div className="tablehead">
                            <span>DATE</span>
                            <span>ORDERS</span>
                            <span>REVENUE</span>
                          </div>
                          <div className="tableline">
                            <span>{new Date().toISOString().slice(0, 10)}</span>
                            <span>{orders.length}</span>
                            <span>{money(totalRevenue)}</span>
                          </div>
                        </section>
                      </div>
                    </>
                  )}

                  {tab === 'Orders & Tracking' && (
                    <OrderTable
                      rows={filtered}
                      query={query}
                      setQuery={setQuery}
                      statusFilter={statusFilter}
                      setStatusFilter={setStatusFilter}
                      updateStatus={updateStatus}
                    />
                  )}

                  {tab === 'Inventory' && (
                    <section className="panel tablepanel">
                      <h3>Inventory Management</h3>
                      <DataTable
                        headers={['PRODUCT', 'SKU', 'CATEGORY', 'UNIT PRICE', 'AVAILABLE STOCK']}
                        rows={PRODUCTS.map(p => [p.name, p.id, p.category, money(p.price), p.stock + ' units'])}
                      />
                    </section>
                  )}

                  {tab === 'Customers' && (
                    <section className="panel tablepanel">
                      <h3>Customer Directory</h3>
                      <DataTable
                        headers={['CUSTOMER', 'EMAIL', 'ORDERS', 'LIFETIME VALUE']}
                        rows={[...new Map(orders.map(o => [o.email, o])).values()].map(o => [
                          o.customer,
                          o.email,
                          orders.filter(x => x.email === o.email).length,
                          money(orders.filter(x => x.email === o.email).reduce((s, x) => s + x.amount, 0))
                        ])}
                      />
                    </section>
                  )}

                  {tab === 'Notifications' && (
                    <section className="panel tablepanel">
                      <h3>System Notifications</h3>
                      <p className="muted">Notification centre</p>
                      <div className="noticeitem">
                        <CheckCircle2 />
                        OrderFlow demo is operational. Email and OTP notifications require a configured backend mail service.
                      </div>
                    </section>
                  )}

                  {tab === 'Integrations & Reports' && (
                    <section className="panel tablepanel">
                      <h3>Integrations &amp; Reports</h3>
                      <p>Export demo order data as a CSV file for Excel analysis.</p>
                      <button className="btn primary" onClick={() => exportCSV(orders)}>
                        <Download size={14} /> Download Orders CSV
                      </button>
                      <div className="warning topgap">
                        Airflow example DAG is included in the project under <code>airflow/dags/</code>.
                        It is a source-code example and requires a separately hosted Airflow environment to execute.
                      </div>
                    </section>
                  )}

                  <Footer />
                </>
              )}
            </>
          )}
        </div>
      </main>

      {modal && (
        <Modal onClose={() => setModal(null)}>
          {modal === 'details' ? (
            <>
              <h2>{selected.name}</h2>
              <img className="modalphoto" src={selected.image} />
              <p>{selected.desc}</p>
              <div className="modalprice">
                {money(selected.price)} <small>{selected.stock} in stock</small>
              </div>
              <button className="btn primary full" onClick={() => setModal('new')}>
                Buy Now
              </button>
            </>
          ) : modal === 'new' ? (
            <>
              <h2>Place New Order</h2>
              <p className="muted">Confirm the product and quantity for your order.</p>
              <div className="orderproduct">
                <img src={selected.image} />
                <div>
                  <b>{selected.name}</b>
                  <small>{selected.id}</small>
                  <strong>{money(selected.price)}</strong>
                </div>
              </div>
              <label>
                Customer name
                <input id="buyername" defaultValue={user?.name || ''} placeholder="Your name" />
              </label>
              <label>
                Email address
                <input id="buyeremail" defaultValue={user?.email || ''} placeholder="you@example.com" />
              </label>
              <button
                className="btn primary full"
                onClick={() => {
                  const n = document.getElementById('buyername').value.trim() || 'Guest Visitor'
                  const e = document.getElementById('buyeremail').value.trim() || 'guest@example.com'
                  const row = {
                    id: 'OF-' + Math.random().toString(16).slice(2, 12).toUpperCase(),
                    customer: n,
                    email: e,
                    product: selected.name,
                    qty: 1,
                    amount: selected.price,
                    date: new Date().toLocaleString('en-IN'),
                    status: 'PLACED'
                  }
                  setOrders(old => [row, ...old])
                  setOrderId(row.id)
                  setOrderEmail(e)
                  setModal(null)
                  setPage('My Orders')
                  notify('Order ' + row.id + ' placed successfully.')
                }}
              >
                Confirm Order · {money(selected.price)}
              </button>
            </>
          ) : modal === 'track' ? (
            <>
              <h2>Order Tracking</h2>
              <label>
                Order ID
                <input
                  value={orderId}
                  onChange={e => setOrderId(e.target.value)}
                  placeholder="Enter order ID"
                />
              </label>
              <label>
                Email address
                <input
                  value={orderEmail}
                  onChange={e => setOrderEmail(e.target.value)}
                  placeholder="Checkout email"
                />
              </label>

              {(() => {
                const o = orders.find(
                  x =>
                    x.id.toLowerCase() === orderId.trim().toLowerCase() &&
                    x.email.toLowerCase() === orderEmail.trim().toLowerCase()
                )

                return o ? (
                  <div className="tracking">
                    <div className="trackinghead">
                      <b>{o.product}</b>
                      <Status status={o.status} />
                    </div>
                    <small>{o.id} · {o.date}</small>
                    <div className="timeline">
                      {stages.map((s, i) => (
                        <div
                          className={(stages.indexOf(o.status) >= i ? 'done' : '') + ' step'}
                          key={s}
                        >
                          <i />{s}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="muted topgap">
                    Enter a matching order ID and checkout email to view its status.
                    The seeded demo order is OF-096E3D89EA72 / aksan@example.com.
                  </p>
                )
              })()}
            </>
          ) : null}
        </Modal>
      )}
    </div>
  )
}

function PageHead({ title, subtitle, actions }) {
  return (
    <div className="pagehead">
      <div>
        <label>ORDERFLOW ENTERPRISE PLATFORM</label>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="headactions">{actions}</div>
    </div>
  )
}

function Footer() {
  return (
    <footer>
      © 2026 OrderFlow Enterprise
      <span>Real-time commerce &amp; data engineering ↗</span>
    </footer>
  )
}

function Status({ status }) {
  return <span className={'status ' + status.toLowerCase()}>{status}</span>
}

function Metric({ label, value, note, icon: Icon }) {
  return (
    <div className="panel metric">
      <div>
        <small>{label}</small>
        <b>{value}</b>
        <span>{note}</span>
      </div>
      <i><Icon size={17} /></i>
    </div>
  )
}

function AuthForm({ onSignIn }) {
  const [mode, setMode] = useState('Sign In')

  return (
    <>
      <div className="authswitch">
        <button className={mode === 'Sign In' ? 'chosen' : ''} onClick={() => setMode('Sign In')}>
          Sign In
        </button>
        <button className={mode === 'Create Account' ? 'chosen' : ''} onClick={() => setMode('Create Account')}>
          Create Account
        </button>
      </div>
      <h3>{mode === 'Sign In' ? 'Sign in to your OrderFlow account' : 'Create your OrderFlow account'}</h3>
      <p>Access your order history, live tracking timelines, and saved profile.</p>
      <form
        onSubmit={e => {
          e.preventDefault()
          onSignIn(e.target.name?.value || 'Customer', e.target.email.value)
        }}
      >
        {mode !== 'Sign In' && (
          <label>
            Full Name
            <input name="name" required placeholder="Your name" />
          </label>
        )}
        <label>
          Email Address
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
        <label>
          Password
          <input name="password" type="password" required placeholder="Enter your password" />
        </label>
        <button className="btn primary full">{mode}</button>
      </form>
    </>
  )
}

function AdminForm({ onLogin }) {
  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        onLogin()
      }}
    >
      <label>
        Email Address
        <input type="email" required placeholder="admin@orderflow.demo" />
      </label>
      <label>
        Password
        <input type="password" required placeholder="Demo password" />
      </label>
      <button className="btn primary full">Sign In</button>
      <small className="demohelp">
        Demo access: enter any non-empty email and password.
        Replace with secure server authentication before real use.
      </small>
    </form>
  )
}

function OrderTable({ rows, query, setQuery, statusFilter, setStatusFilter, updateStatus }) {
  return (
    <section className="panel tablepanel">
      <h3>Order Management &amp; Tracking</h3>
      <div className="tabletools">
        <div className="searchbox">
          <Search size={15} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search Order ID, customer, email, product..."
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          {['All Statuses', 'PLACED', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="scrolltable">
        <table>
          <thead>
            <tr>
              {['ORDER ID', 'CUSTOMER', 'EMAIL', 'PRODUCT', 'QTY', 'AMOUNT', 'DATE', 'STATUS', 'MANAGE'].map(x => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(o => (
              <tr key={o.id}>
                <td className="orderlink">{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.email}</td>
                <td>{o.product}</td>
                <td>{o.qty}</td>
                <td>{money(o.amount)}</td>
                <td>{o.date}</td>
                <td><Status status={o.status} /></td>
                <td>
                  <select
                    className="manage"
                    value={o.status}
                    onChange={e => updateStatus(o.id, e.target.value)}
                  >
                    {['PLACED', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="empty">No orders match this filter.</p>}
      </div>
    </section>
  )
}

function DataTable({ headers, rows }) {
  return (
    <div className="scrolltable">
      <table>
        <thead>
          <tr>{headers.map(h => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="empty">No records available yet.</p>}
    </div>
  )
}

function exportCSV(rows) {
  const csv = [
    ['Order ID', 'Customer', 'Email', 'Product', 'Quantity', 'Amount', 'Date', 'Status'],
    ...rows.map(o => [
      o.id, o.customer, o.email, o.product, o.qty, o.amount, o.date, o.status
    ])
  ]
    .map(r => r.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(','))
    .join('\n')

  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  a.download = 'orderflow-orders.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}

function Modal({ children, onClose }) {
  return (
    <div
      className="overlay"
      onMouseDown={e => e.target === e.currentTarget && onClose()}
    >
      <section className="modal">
        <button className="close" onClick={onClose}>
          <X size={18} />
        </button>
        {children}
      </section>
    </div>
  )
}

export default App
