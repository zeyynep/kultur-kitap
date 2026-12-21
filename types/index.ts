/**
 * Merkezi tip tanımları. Hem Nuxt uygulaması hem Express API tarafından kullanılır.
 */

export type ID = string

export type CoverType = 'Karton Kapak' | 'Sert Kapak' | 'Ciltli'

export type CoverShape = 'portrait' | 'square' | 'landscape'

export interface Book {
  id: ID
  isbn: string
  title: string
  slug: string
  authorId: ID
  translatorId: ID | null
  publisher: string
  categoryIds: ID[]
  seriesId: ID | null
  seriesNo: number | null
  description: string
  coverImage: string
  coverShape: CoverShape
  listPrice: number
  salePrice: number
  discountRate: number
  pageCount: number
  publishDate: string
  editionNo: number
  coverType: CoverType
  width: number
  height: number
  stock: number
  salesCount: number
  readingListCount: number
  viewCount: number
  isNew: boolean
  isReprint: boolean
  isRecommended: boolean
  tags: string[]
}

/** Listeleme kartlarında kullanılan, ilişkileri çözülmüş kitap özeti */
export interface BookSummary {
  id: ID
  slug: string
  title: string
  coverImage: string
  coverShape: CoverShape
  listPrice: number
  salePrice: number
  discountRate: number
  stock: number
  coverType: CoverType
  isNew: boolean
  isReprint: boolean
  isBestseller: boolean
  author: { name: string; slug: string } | null
  series: { name: string; slug: string; no: number | null } | null
}

export interface BookDetail extends Book {
  author: Author | null
  translator: Translator | null
  categories: CategorySummary[]
  series: BookSeries | null
}

export interface Category {
  id: ID
  name: string
  slug: string
  description: string
  parentId: ID | null
  image: string | null
  order: number
}

export interface CategorySummary {
  id: ID
  name: string
  slug: string
  parentId: ID | null
}

export interface CategoryNode extends Category {
  children: CategoryNode[]
  bookCount: number
  parentSlug: string | null
}

export interface Author {
  id: ID
  name: string
  slug: string
  biography: string
  image: string | null
  birthYear: number | null
  deathYear: number | null
}

export interface AuthorWithCount extends Author {
  bookCount: number
}

export interface Translator {
  id: ID
  name: string
  slug: string
  biography: string
}

export interface BookSeries {
  id: ID
  name: string
  slug: string
  description: string
  color: string
}

export interface BookSeriesWithCount extends BookSeries {
  bookCount: number
}

export interface BlogPost {
  id: ID
  title: string
  slug: string
  excerpt: string
  content: string[]
  image: string
  publishedAt: string
  relatedBookIds: ID[]
}

export interface Banner {
  id: ID
  title: string
  subtitle: string
  text: string
  link: string
  theme: 'navy' | 'teal' | 'orange' | 'plum' | 'forest' | 'sand' | 'sky' | 'wine'
  active: boolean
  order: number
}

export interface Campaign {
  id: ID
  title: string
  highlight: string
  text: string
  buttonText: string
  link: string
  theme: 'mint' | 'peach' | 'ice' | 'rose'
  active: boolean
}

export interface Catalog {
  id: ID
  title: string
  year: number
  description: string
  file: string
  sizeKb: number
}

export interface BooksellerPick {
  id: ID
  bookId: ID
  group: 'yetiskin' | 'cocuk'
  rank: number
  note: string
  bookstore: string
}

export interface BooksellerRecommendations {
  month: string
  intro: string
  picks: BooksellerPick[]
}

export interface HomeLists {
  bestsellers: ID[]
  newBooks: ID[]
  reprints: ID[]
  featured: ID[]
}

export interface Address {
  id: ID
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id'>

export interface CartItem {
  bookId: ID
  quantity: number
}

/** İstemcide gösterim için zenginleştirilmiş sepet satırı */
export interface CartLine extends CartItem {
  book: BookSummary
}

export type OrderStatus = 'beklemede' | 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal'

export type PaymentMethod = 'kredi-karti' | 'havale'

export type ShippingCarrier = 'yurtici' | 'aras'

export interface OrderItem {
  bookId: ID
  title: string
  slug: string
  coverImage: string
  authorName: string
  unitListPrice: number
  unitPrice: number
  quantity: number
  lineTotal: number
}

export interface OrderContact {
  fullName: string
  email: string
  phone: string
}

export interface Order {
  id: ID
  orderNo: string
  userId: ID | null
  createdAt: string
  status: OrderStatus
  statusHistory: { status: OrderStatus; at: string }[]
  items: OrderItem[]
  contact: OrderContact
  shippingAddress: AddressInput
  billingAddress: AddressInput
  carrier: ShippingCarrier
  paymentMethod: PaymentMethod
  note: string
  couponCode: string | null
  subtotal: number
  discountTotal: number
  shippingFee: number
  total: number
  simulated: true
}

export interface CreateOrderPayload {
  items: CartItem[]
  contact: OrderContact
  shippingAddress: AddressInput
  billingSameAsShipping: boolean
  billingAddress: AddressInput | null
  carrier: ShippingCarrier
  paymentMethod: PaymentMethod
  note: string
  couponCode: string | null
  acceptTerms: boolean
}

export interface CreateOrderResult {
  order: Order
  accessToken: string
}

export type UserRole = 'customer' | 'admin'

export interface User {
  uid: ID
  email: string
  displayName: string
  phone: string
  role: UserRole
  emailVerified: boolean
  createdAt: string
}

export interface ReadingList {
  userId: ID
  bookIds: ID[]
  updatedAt: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiResponse<T> {
  ok: true
  data: T
}

export interface ApiErrorBody {
  ok: false
  error: { code: string; message: string; fields?: Record<string, string> }
}

export interface PaginatedResponse<T> {
  ok: true
  data: T[]
  pagination: Pagination
}

export type SortOption =
  | 'featured'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc'
  | 'date-desc'
  | 'date-asc'
  | 'bestseller'

export type BestsellerPeriod = 'gunluk' | 'haftalik' | 'aylik' | 'yillik' | 'tumu'

export interface FilterOptions {
  category?: string
  author?: string
  series?: string
  translator?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  showOutOfStock?: boolean
  tag?: 'new' | 'reprint' | 'recommended'
  sort?: SortOption
  page?: number
  limit?: number
}

export type SearchType = 'all' | 'title' | 'author' | 'isbn' | 'keyword' | 'series' | 'category' | 'translator'

export interface SearchSuggestion {
  books: BookSummary[]
  authors: { name: string; slug: string }[]
  total: number
}

export interface SearchResult {
  query: string
  type: SearchType
  books: BookSummary[]
  pagination: Pagination
}

export interface AdminStats {
  totalBooks: number
  totalCategories: number
  totalAuthors: number
  totalOrders: number
  totalUsers: number
  totalSales: number
  lowStockBooks: BookSummary[]
  recentOrders: Order[]
  dataBackend: 'firestore' | 'json'
}

export interface AppConfigInfo {
  authMode: 'firebase' | 'demo'
  dataBackend: 'firestore' | 'json'
  freeShippingThreshold: number
  carriers: { id: ShippingCarrier; name: string; fee: number }[]
}

export interface CartValidationLine {
  bookId: ID
  requested: number
  quantity: number
  available: number
  unitPrice: number
  unitListPrice: number
  lineTotal: number
  adjusted: boolean
  book: BookSummary | null
}

export interface CartValidation {
  lines: CartValidationLine[]
  itemCount: number
  titleCount: number
  listTotal: number
  subtotal: number
  couponCode: string | null
  couponDiscount: number
  couponError: string | null
  freeShippingRemaining: number
  messages: string[]
}

export interface ContactMessage {
  fullName: string
  email: string
  subject: string
  message: string
}

export interface JobApplication {
  fullName: string
  email: string
  phone: string
  position: string
  coverLetter: string
  kvkk: boolean
}
