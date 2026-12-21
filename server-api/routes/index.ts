import { Router } from 'express'
import * as admin from '../controllers/adminController'
import * as authC from '../controllers/authController'
import * as catalog from '../controllers/catalogController'
import * as me from '../controllers/meController'
import * as orders from '../controllers/orderController'
import * as search from '../controllers/searchController'
import { handle } from '../lib/http'
import { optionalAuth, requireAdmin, requireAuth } from '../middleware/auth'

export function createRouter(): Router {
  const r = Router()

  r.get('/health', (_req, res) => {
    res.json({ ok: true, data: { status: 'up', time: new Date().toISOString() } })
  })
  r.get('/config', handle(authC.appConfig))

  // Katalog
  r.get('/home', catalog.home)
  r.get('/books', catalog.listBooks)
  r.post('/books/batch', catalog.booksBatch)
  r.get('/books/:slug', catalog.getBook)
  r.get('/books/:slug/related', catalog.relatedBooks)
  r.get('/categories', catalog.listCategories)
  r.get('/categories/:slug', catalog.getCategory)
  r.get('/categories/:slug/featured', catalog.categoryFeatured)
  r.get('/authors', catalog.listAuthors)
  r.get('/authors/highlights', catalog.authorsHighlights)
  r.get('/authors/:slug', catalog.getAuthor)
  r.get('/translators', catalog.listTranslators)
  r.get('/series', catalog.listSeries)
  r.get('/series/:slug', catalog.getSeriesDetail)
  r.get('/search', search.search)
  r.get('/search/suggestions', search.suggestions)
  r.get('/best-sellers', catalog.bestSellers)
  r.get('/new-books/sections', catalog.newBookSections)
  r.get('/new-books', catalog.newBooks)
  r.get('/reprints', catalog.reprints)
  r.get('/recommendations', catalog.recommendations)
  r.get('/reading-list-favorites', catalog.readingListFavorites)
  r.get('/blog', catalog.listBlog)
  r.get('/blog/:slug', catalog.getBlogPost)
  r.get('/catalogs', catalog.listCatalogs)
  r.get('/banners', catalog.listBanners)
  r.get('/campaigns', catalog.listCampaigns)

  // Formlar
  r.post('/contact', handle(orders.contact))
  r.post('/job-applications', handle(orders.jobApplication))
  r.post('/newsletter', handle(orders.newsletter))

  // Kimlik doğrulama (demo modu) + ortak profil
  r.post('/auth/register', handle(authC.register))
  r.post('/auth/login', handle(authC.login))
  r.post('/auth/password-reset/request', handle(authC.requestPasswordReset))
  r.post('/auth/password-reset/confirm', handle(authC.confirmPasswordReset))
  r.post('/auth/verify-email/request', requireAuth, handle(authC.requestVerifyEmail))
  r.post('/auth/verify-email/confirm', handle(authC.confirmVerifyEmail))
  r.get('/auth/me', requireAuth, handle(authC.me))

  // Kullanıcıya özel veriler (her istekte sunucu tarafında yetki kontrolü)
  r.get('/me/profile', requireAuth, handle(me.getProfile))
  r.put('/me/profile', requireAuth, handle(me.updateProfile))
  r.get('/me/cart', requireAuth, handle(me.getCart))
  r.put('/me/cart', requireAuth, handle(me.putCart))
  r.post('/me/cart/merge', requireAuth, handle(me.mergeCart))
  r.get('/me/reading-list', requireAuth, handle(me.getReadingList))
  r.post('/me/reading-list/:bookId', requireAuth, handle(me.addToReadingList))
  r.delete('/me/reading-list/:bookId', requireAuth, handle(me.removeFromReadingList))
  r.get('/me/addresses', requireAuth, handle(me.listAddresses))
  r.post('/me/addresses', requireAuth, handle(me.createAddress))
  r.put('/me/addresses/:id', requireAuth, handle(me.updateAddress))
  r.delete('/me/addresses/:id', requireAuth, handle(me.deleteAddress))
  r.get('/me/orders', requireAuth, handle(me.myOrders))
  r.get('/me/orders/:id', requireAuth, handle(me.myOrder))

  // Sepet doğrulama ve sipariş
  r.post('/cart/validate', orders.validate)
  r.post('/orders', optionalAuth, handle(orders.placeOrder))
  r.get('/orders/lookup', handle(orders.lookup))

  // Yönetim paneli — tüm uçlar sunucu tarafında yönetici yetkisi ister
  const a = Router()
  a.use(requireAdmin)
  a.get('/stats', handle(admin.stats))
  a.get('/meta', admin.adminMeta)
  a.get('/books', admin.adminBooks)
  a.post('/books', admin.createBook)
  a.get('/books/:id', admin.adminBook)
  a.put('/books/:id', admin.updateBook)
  a.patch('/books/:id/stock-price', admin.patchStockPrice)
  a.delete('/books/:id', admin.deleteBook)
  a.post('/uploads', admin.uploadImage)
  a.post('/categories', admin.createCategory)
  a.put('/categories/:id', admin.updateCategory)
  a.delete('/categories/:id', admin.deleteCategory)
  a.get('/authors', admin.adminAuthors)
  a.post('/authors', admin.createAuthor)
  a.put('/authors/:id', admin.updateAuthor)
  a.delete('/authors/:id', admin.deleteAuthor)
  a.get('/orders', handle(admin.adminOrders))
  a.get('/orders/:id', handle(admin.adminOrder))
  a.patch('/orders/:id/status', handle(admin.updateOrderStatus))
  a.get('/users', handle(admin.adminUsers))
  a.get('/users/:uid', handle(admin.adminUser))
  a.get('/content', admin.getContent)
  a.put('/content/home-lists', admin.putHomeLists)
  a.put('/content/recommendations', admin.putRecommendations)
  a.put('/content/banners', admin.putBanners)
  a.put('/content/campaigns', admin.putCampaigns)
  a.post('/blog', admin.createPost)
  a.put('/blog/:id', admin.updatePost)
  a.delete('/blog/:id', admin.deletePost)
  r.use('/admin', a)

  return r
}
