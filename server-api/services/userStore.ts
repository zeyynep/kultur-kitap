import type { Firestore } from 'firebase-admin/firestore'
import type { Address, CartItem, Order, User } from '../../types'
import { readJson, writeJson } from '../lib/jsonStore'

/**
 * Kullanıcıya özel veri deposu.
 * Firebase yapılandırılmışsa Cloud Firestore (users, carts, readingLists, addresses, orders, messages koleksiyonları),
 * aksi halde yerel JSON dosyası kullanılır. İki uygulama da aynı arayüzü sağlar.
 */
export interface UserStore {
  readonly backend: 'firestore' | 'json'
  getUser(uid: string): Promise<User | null>
  saveUser(user: User): Promise<void>
  listUsers(): Promise<User[]>
  getCart(uid: string): Promise<CartItem[]>
  setCart(uid: string, items: CartItem[]): Promise<void>
  getReadingList(uid: string): Promise<string[]>
  setReadingList(uid: string, bookIds: string[]): Promise<void>
  listAddresses(uid: string): Promise<Address[]>
  saveAddress(uid: string, address: Address): Promise<void>
  deleteAddress(uid: string, id: string): Promise<void>
  createOrder(order: Order): Promise<void>
  getOrder(id: string): Promise<Order | null>
  getOrderByNo(orderNo: string): Promise<Order | null>
  listOrdersByUser(uid: string): Promise<Order[]>
  listOrders(): Promise<Order[]>
  updateOrder(order: Order): Promise<void>
  addMessage(kind: 'contact' | 'job' | 'newsletter', data: Record<string, unknown>): Promise<void>
}

interface JsonDb {
  users: Record<string, User>
  carts: Record<string, { items: CartItem[]; updatedAt: string }>
  readingLists: Record<string, { bookIds: string[]; updatedAt: string }>
  addresses: Record<string, Address & { userId: string }>
  orders: Record<string, Order>
  messages: { kind: string; data: Record<string, unknown>; createdAt: string }[]
}

const DB_FILE = 'user-db.json'
const emptyDb = (): JsonDb => ({ users: {}, carts: {}, readingLists: {}, addresses: {}, orders: {}, messages: [] })

export class JsonUserStore implements UserStore {
  readonly backend = 'json' as const
  private db(): JsonDb {
    const d = readJson<JsonDb>(DB_FILE, emptyDb())
    return { ...emptyDb(), ...d }
  }

  private save(d: JsonDb): void {
    writeJson(DB_FILE, d)
  }

  async getUser(uid: string): Promise<User | null> {
    return this.db().users[uid] ?? null
  }

  async saveUser(user: User): Promise<void> {
    const d = this.db()
    d.users[user.uid] = user
    this.save(d)
  }

  async listUsers(): Promise<User[]> {
    return Object.values(this.db().users).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async getCart(uid: string): Promise<CartItem[]> {
    return this.db().carts[uid]?.items ?? []
  }

  async setCart(uid: string, items: CartItem[]): Promise<void> {
    const d = this.db()
    d.carts[uid] = { items, updatedAt: new Date().toISOString() }
    this.save(d)
  }

  async getReadingList(uid: string): Promise<string[]> {
    return this.db().readingLists[uid]?.bookIds ?? []
  }

  async setReadingList(uid: string, bookIds: string[]): Promise<void> {
    const d = this.db()
    d.readingLists[uid] = { bookIds, updatedAt: new Date().toISOString() }
    this.save(d)
  }

  async listAddresses(uid: string): Promise<Address[]> {
    return Object.values(this.db().addresses)
      .filter((a) => a.userId === uid)
      .map(({ userId: _u, ...a }) => a)
  }

  async saveAddress(uid: string, address: Address): Promise<void> {
    const d = this.db()
    if (address.isDefault) {
      Object.values(d.addresses).forEach((a) => {
        if (a.userId === uid) a.isDefault = false
      })
    }
    d.addresses[address.id] = { ...address, userId: uid }
    this.save(d)
  }

  async deleteAddress(uid: string, id: string): Promise<void> {
    const d = this.db()
    if (d.addresses[id]?.userId === uid) delete d.addresses[id]
    this.save(d)
  }

  async createOrder(order: Order): Promise<void> {
    const d = this.db()
    d.orders[order.id] = order
    this.save(d)
  }

  async getOrder(id: string): Promise<Order | null> {
    return this.db().orders[id] ?? null
  }

  async getOrderByNo(orderNo: string): Promise<Order | null> {
    return Object.values(this.db().orders).find((o) => o.orderNo === orderNo) ?? null
  }

  async listOrdersByUser(uid: string): Promise<Order[]> {
    return (await this.listOrders()).filter((o) => o.userId === uid)
  }

  async listOrders(): Promise<Order[]> {
    return Object.values(this.db().orders).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async updateOrder(order: Order): Promise<void> {
    await this.createOrder(order)
  }

  async addMessage(kind: 'contact' | 'job' | 'newsletter', data: Record<string, unknown>): Promise<void> {
    const d = this.db()
    d.messages.push({ kind, data, createdAt: new Date().toISOString() })
    this.save(d)
  }
}

export class FirestoreUserStore implements UserStore {
  readonly backend = 'firestore' as const
  constructor(private fs: Firestore) {}

  async getUser(uid: string): Promise<User | null> {
    const snap = await this.fs.collection('users').doc(uid).get()
    return snap.exists ? (snap.data() as User) : null
  }

  async saveUser(user: User): Promise<void> {
    await this.fs.collection('users').doc(user.uid).set(user, { merge: true })
  }

  async listUsers(): Promise<User[]> {
    const snap = await this.fs.collection('users').orderBy('createdAt', 'desc').limit(500).get()
    return snap.docs.map((d) => d.data() as User)
  }

  async getCart(uid: string): Promise<CartItem[]> {
    const snap = await this.fs.collection('carts').doc(uid).get()
    return snap.exists ? ((snap.data()?.items as CartItem[] | undefined) ?? []) : []
  }

  async setCart(uid: string, items: CartItem[]): Promise<void> {
    await this.fs.collection('carts').doc(uid).set({ userId: uid, items, updatedAt: new Date().toISOString() })
  }

  async getReadingList(uid: string): Promise<string[]> {
    const snap = await this.fs.collection('readingLists').doc(uid).get()
    return snap.exists ? ((snap.data()?.bookIds as string[] | undefined) ?? []) : []
  }

  async setReadingList(uid: string, bookIds: string[]): Promise<void> {
    await this.fs.collection('readingLists').doc(uid).set({ userId: uid, bookIds, updatedAt: new Date().toISOString() })
  }

  async listAddresses(uid: string): Promise<Address[]> {
    const snap = await this.fs.collection('addresses').where('userId', '==', uid).get()
    return snap.docs.map((d) => {
      const { userId: _u, ...a } = d.data() as Address & { userId: string }
      return a
    })
  }

  async saveAddress(uid: string, address: Address): Promise<void> {
    const batch = this.fs.batch()
    if (address.isDefault) {
      const others = await this.fs.collection('addresses').where('userId', '==', uid).get()
      others.docs.forEach((d) => batch.update(d.ref, { isDefault: false }))
    }
    batch.set(this.fs.collection('addresses').doc(address.id), { ...address, userId: uid })
    await batch.commit()
  }

  async deleteAddress(uid: string, id: string): Promise<void> {
    const ref = this.fs.collection('addresses').doc(id)
    const snap = await ref.get()
    if (snap.exists && snap.data()?.userId === uid) await ref.delete()
  }

  async createOrder(order: Order): Promise<void> {
    await this.fs.collection('orders').doc(order.id).set(order)
  }

  async getOrder(id: string): Promise<Order | null> {
    const snap = await this.fs.collection('orders').doc(id).get()
    return snap.exists ? (snap.data() as Order) : null
  }

  async getOrderByNo(orderNo: string): Promise<Order | null> {
    const snap = await this.fs.collection('orders').where('orderNo', '==', orderNo).limit(1).get()
    return snap.empty ? null : (snap.docs[0]?.data() as Order)
  }

  async listOrdersByUser(uid: string): Promise<Order[]> {
    const snap = await this.fs.collection('orders').where('userId', '==', uid).get()
    return snap.docs.map((d) => d.data() as Order).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async listOrders(): Promise<Order[]> {
    const snap = await this.fs.collection('orders').orderBy('createdAt', 'desc').limit(500).get()
    return snap.docs.map((d) => d.data() as Order)
  }

  async updateOrder(order: Order): Promise<void> {
    await this.fs.collection('orders').doc(order.id).set(order)
  }

  async addMessage(kind: 'contact' | 'job' | 'newsletter', data: Record<string, unknown>): Promise<void> {
    await this.fs.collection('messages').add({ kind, data, createdAt: new Date().toISOString() })
  }
}
