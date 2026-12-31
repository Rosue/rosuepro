import React, { useMemo, useRef } from 'react'
import TopNavbar from '../components/TopNavbar'
import { Button, Container, Form, InputGroup, Pagination } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import BlogPromoVideo from '../components/BlogPromoVideo'
import { blogPostsByNewest, formatPublishedDate } from '../data/blogPosts'

export const POSTS_PER_PAGE = 9

function parsePage(value) {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1
}

function matchesQuery(post, normalizedQuery) {
  if (!normalizedQuery) return true
  const searchable = [
    post.cardTitle,
    post.cardExcerpt,
    post.ctaLabel,
    post.datePublished,
    formatPublishedDate(post.datePublished),
  ]
    .join(' ')
    .toLowerCase()
  return searchable.includes(normalizedQuery)
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const listTopRef = useRef(null)

  const query = searchParams.get('q') || ''
  const normalizedQuery = query.trim().toLowerCase()
  const allPosts = useMemo(() => blogPostsByNewest(), [])

  const filteredPosts = useMemo(
    () => allPosts.filter((post) => matchesQuery(post, normalizedQuery)),
    [allPosts, normalizedQuery]
  )

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  const currentPage = Math.min(parsePage(searchParams.get('page')), totalPages)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)

  const handleSearchChange = (event) => {
    const nextValue = event.target.value
    const nextParams = new URLSearchParams(searchParams)
    if (nextValue) {
      nextParams.set('q', nextValue)
    } else {
      nextParams.delete('q')
    }
    nextParams.delete('page')
    setSearchParams(nextParams, { replace: true })
  }

  const handleClearSearch = () => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('q')
    nextParams.delete('page')
    setSearchParams(nextParams, { replace: true })
  }

  const handlePageChange = (page) => {
    const targetPage = Math.min(Math.max(1, page), totalPages)
    if (targetPage === currentPage) return
    const nextParams = new URLSearchParams(searchParams)
    if (targetPage === 1) {
      nextParams.delete('page')
    } else {
      nextParams.set('page', String(targetPage))
    }
    setSearchParams(nextParams)
    if (listTopRef.current && typeof listTopRef.current.scrollIntoView === 'function') {
      listTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const rangeStart = filteredPosts.length === 0 ? 0 : startIndex + 1
  const rangeEnd = Math.min(startIndex + POSTS_PER_PAGE, filteredPosts.length)

  return (
    <>
    <TopNavbar/>
    <Container as="main" id="main-content" className='main-content'>
      <h1 className='text-center txt-dark'>Jamaica website &amp; WhatsApp guides</h1>
      <p className="text-center text-muted mx-auto" style={{ maxWidth: '40rem' }}>
        Practical articles on website pricing, WhatsApp chatbots, and online tools for small businesses — from RosuePro, fully remote worldwide.
      </p>
      <BlogPromoVideo />
      <div ref={listTopRef} className="blog-controls mx-auto mt-4">
        <Form onSubmit={(event) => event.preventDefault()} role="search" aria-label="Search blog guides">
          <Form.Label htmlFor="blog-search-input" className="visually-hidden">
            Search guides
          </Form.Label>
          <InputGroup>
            <Form.Control
              id="blog-search-input"
              type="search"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search guides (e.g. WhatsApp, booking, e-commerce)..."
              aria-label="Search guides"
            />
            {query && (
              <Button
                variant="outline-secondary"
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                Clear
              </Button>
            )}
          </InputGroup>
        </Form>
        <p className="blog-results-summary text-center text-muted small mt-2 mb-0" aria-live="polite">
          {filteredPosts.length === 0
            ? `No guides found for "${query.trim()}".`
            : normalizedQuery
              ? `Showing ${rangeStart}–${rangeEnd} of ${filteredPosts.length} matching ${filteredPosts.length === 1 ? 'guide' : 'guides'}`
              : `Showing ${rangeStart}–${rangeEnd} of ${filteredPosts.length} guides`}
        </p>
      </div>
      {visiblePosts.length > 0 ? (
        <div className='blog-article-cards d-flex flex-wrap justify-content-center gap-4 w-100 mt-4 mb-4'>
          {visiblePosts.map((post) => (
            <article className="card" style={{ width: '18rem' }} key={post.path}>
              <Link to={post.path}>
                <img
                  src={post.image}
                  className="card-img-top"
                  alt={post.imageAlt}
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="card-body d-flex flex-column">
                <p className="small text-muted mb-2">
                  <time dateTime={post.datePublished}>{formatPublishedDate(post.datePublished)}</time>
                </p>
                <h2 className="h5 card-title">
                  <Link to={post.path} className="text-reset text-decoration-none">{post.cardTitle}</Link>
                </h2>
                <p className="card-text flex-grow-1">{post.cardExcerpt}</p>
                <Link to={post.path} className="btn btn-primary mt-auto align-self-start">{post.ctaLabel}</Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center my-5">
          <p className="text-muted mb-3">Try a different keyword or clear the search to browse all guides.</p>
          <Button variant="primary" type="button" onClick={handleClearSearch}>
            Show all guides
          </Button>
        </div>
      )}
      {totalPages > 1 && (
        <nav aria-label="Blog pagination" className="d-flex justify-content-center mt-2 mb-5">
          <Pagination className="blog-pagination mb-0">
            <Pagination.Prev
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            />
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1
              return (
                <Pagination.Item
                  key={page}
                  active={page === currentPage}
                  onClick={() => handlePageChange(page)}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </Pagination.Item>
              )
            })}
            <Pagination.Next
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            />
          </Pagination>
        </nav>
      )}
    </Container>
    </>
  )
}

