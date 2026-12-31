import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Blog, { POSTS_PER_PAGE } from './pages/Blog';
import { blogPostsByNewest } from './data/blogPosts';

const allPosts = blogPostsByNewest();

function renderBlog(initialEntry = '/blog') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Blog />
    </MemoryRouter>
  );
}

test('paginates blog posts on initial load', () => {
  renderBlog();

  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  const articles = screen.getAllByRole('article');

  expect(articles).toHaveLength(POSTS_PER_PAGE);
  expect(
    screen.getByText(`Showing 1–${POSTS_PER_PAGE} of ${totalPosts} guides`)
  ).toBeInTheDocument();
  expect(screen.getByText(allPosts[0].cardTitle)).toBeInTheDocument();
  expect(screen.queryByText(allPosts[POSTS_PER_PAGE].cardTitle)).not.toBeInTheDocument();

  const pagination = screen.getByRole('navigation', { name: 'Blog pagination' });
  expect(within(pagination).getByText(String(totalPages))).toBeInTheDocument();
  expect(within(pagination).getByText('Previous').closest('li')).toHaveClass('disabled');
  expect(within(pagination).getByRole('button', { name: 'Next page' })).toBeInTheDocument();
});

test('navigates between pages with page numbers, Next, and Previous', () => {
  renderBlog();

  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  const pagination = screen.getByRole('navigation', { name: 'Blog pagination' });

  fireEvent.click(within(pagination).getByRole('button', { name: '2' }));

  expect(
    screen.getByText(`Showing ${POSTS_PER_PAGE + 1}–${POSTS_PER_PAGE * 2} of ${totalPosts} guides`)
  ).toBeInTheDocument();
  expect(screen.getByText(allPosts[POSTS_PER_PAGE].cardTitle)).toBeInTheDocument();
  expect(screen.queryByText(allPosts[0].cardTitle)).not.toBeInTheDocument();

  for (let page = 3; page <= totalPages; page += 1) {
    fireEvent.click(within(pagination).getByRole('button', { name: 'Next page' }));

    const pageStart = (page - 1) * POSTS_PER_PAGE + 1;
    const pageEnd = Math.min(page * POSTS_PER_PAGE, totalPosts);
    expect(
      screen.getByText(`Showing ${pageStart}–${pageEnd} of ${totalPosts} guides`)
    ).toBeInTheDocument();
  }
  expect(within(pagination).getByText('Next').closest('li')).toHaveClass('disabled');

  fireEvent.click(within(pagination).getByRole('button', { name: 'Previous page' }));
  const prevPage = totalPages - 1;
  const prevStart = (prevPage - 1) * POSTS_PER_PAGE + 1;
  const prevEnd = Math.min(prevPage * POSTS_PER_PAGE, totalPosts);
  expect(
    screen.getByText(`Showing ${prevStart}–${prevEnd} of ${totalPosts} guides`)
  ).toBeInTheDocument();
});

test('filters blog posts by search query, resets to page 1, and clears search', () => {
  renderBlog('/blog?page=2');

  const searchInput = screen.getByRole('searchbox', { name: 'Search guides' });
  userEvent.type(searchInput, 'music');

  expect(screen.getAllByRole('article')).toHaveLength(1);
  expect(screen.getByText('Basic Tips on how to Market your music')).toBeInTheDocument();
  expect(screen.getByText('Showing 1–1 of 1 matching guide')).toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Blog pagination' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));

  expect(searchInput).toHaveValue('');
  expect(screen.getAllByRole('article')).toHaveLength(POSTS_PER_PAGE);
  expect(
    screen.getByText(`Showing 1–${POSTS_PER_PAGE} of ${allPosts.length} guides`)
  ).toBeInTheDocument();
});

test('shows empty state when no guides match and allows restoring all guides', () => {
  renderBlog();

  const searchInput = screen.getByRole('searchbox', { name: 'Search guides' });
  userEvent.type(searchInput, 'xyznonexistentguide');

  expect(screen.queryAllByRole('article')).toHaveLength(0);
  expect(screen.getByText('No guides found for "xyznonexistentguide".')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Show all guides' }));

  expect(searchInput).toHaveValue('');
  expect(screen.getAllByRole('article')).toHaveLength(POSTS_PER_PAGE);
});

test('clamps out-of-range page query parameter to the last page', () => {
  renderBlog('/blog?page=999');

  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  const lastStart = (totalPages - 1) * POSTS_PER_PAGE + 1;

  expect(
    screen.getByText(`Showing ${lastStart}–${totalPosts} of ${totalPosts} guides`)
  ).toBeInTheDocument();
  expect(screen.getByText(allPosts[totalPosts - 1].cardTitle)).toBeInTheDocument();
});
