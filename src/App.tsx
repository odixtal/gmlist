import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { WishlistPage } from '@/pages/WishlistPage';
import { ReviewPage } from '@/pages/ReviewPage';
import { LibraryPage } from '@/pages/LibraryPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useGameStore } from '@/features/games/store/useGameStore';

function Layout() {
  const count = useGameStore((state) => state.favoriteIds.length);

  return (
    <>
      <header className="app-header">
        <div className="header-inner">
          <NavLink className="brand" to="/">gm<span>list</span></NavLink>
          <nav aria-label="Основная навигация">
            <NavLink to="/" end>Каталог</NavLink>
            <NavLink to="/library">Мои игры</NavLink>
            <NavLink to="/wishlist">Вишлист <span className="nav-count">{count}</span></NavLink>
          </nav>
        </div>
      </header>
      <main className="app-main"><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="library/:id/review" element={<ReviewPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
