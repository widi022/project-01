"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AppLayout } from "@/components/layout/AppLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { BookDetail } from "@/components/book/BookDetail";
import { ReviewForm } from "@/components/book/BookDetail/ReviewSection/ReviewForm";
import { AdminPage } from "@/features/admin/AdminPage";
import { LoginPage } from "@/features/auth/LoginPage";
import { loginUser, registerUser } from "@/features/auth/LoginPage/authApi";
import type { RegisterPayload } from "@/features/auth/LoginPage/authApi";
import { RegisterPage } from "@/features/auth/RegisterPage";
import { BookListPage } from "@/features/books/BookListPage";
import { CartPage } from "@/features/cart/CartPage";
import { CheckoutPage } from "@/features/checkout/CheckoutPage";
import { MyLoansPage } from "@/features/loans/MyLoansPage";
import { MyProfilePage } from "@/features/profile/MyProfilePage";
import { ReviewsPage } from "@/features/reviews/ReviewsPage";
import { addToCart, clearCart, removeFromCart } from "@/store/cartSlice";
import { hydrateSession, setSession } from "@/store/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  openBook,
  setCategory,
  setSearch,
  setView,
} from "@/store/uiSlice";
import {
  api,
  Book,
  Category,
  Loan,
  Review,
  Session,
  User,
  qs,
} from "@/lib/api";

type Toast = { type: "success" | "error"; message: string } | null;

type AdminOverview = {
  totals?: { users: number; books: number };
  loans?: { active: number; overdue: number };
};

export function LibraryApp() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const { token, user } = useAppSelector((state) => state.auth);
  const { search, categoryId, minRating, activeView, selectedBookId } =
    useAppSelector((state) => state.ui);
  const cartItems = useAppSelector((state) => state.cart.items);
  const [toast, setToast] = useState<Toast>(null);
  const [reviewBook, setReviewBook] = useState<Book | null>(null);

  useEffect(() => {
    dispatch(hydrateSession());
  }, [dispatch]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const authedApi = <T,>(path: string, init?: RequestInit) =>
    api<T>(path, { ...init, token });

  const booksQuery = useQuery({
    queryKey: ["books", search, categoryId, minRating],
    queryFn: () =>
      api<{ books: Book[] }>(
        `/api/books${qs({ q: search, categoryId, minRating, limit: 24 })}`
      ),
  });

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: () => api<{ categories: Category[] }>("/api/categories"),
  });

  const detailQuery = useQuery({
    queryKey: ["book", selectedBookId],
    queryFn: () => api<Book>(`/api/books/${selectedBookId}`),
    enabled: Boolean(selectedBookId),
  });

  const loansQuery = useQuery({
    queryKey: ["my-loans", token],
    queryFn: () => authedApi<{ loans: Loan[] }>("/api/loans/my?limit=30"),
    enabled: Boolean(token),
  });

  const profileQuery = useQuery({
    queryKey: ["me", token],
    queryFn: () => authedApi<User & { stats?: Record<string, number> }>("/api/me"),
    enabled: Boolean(token),
  });

  const reviewsQuery = useQuery({
    queryKey: ["my-reviews", token],
    queryFn: () => authedApi<{ reviews: Review[] }>("/api/me/reviews?limit=30"),
    enabled: Boolean(token),
  });

  const adminOverviewQuery = useQuery({
    queryKey: ["admin-overview", token],
    queryFn: () => authedApi<AdminOverview>("/api/admin/overview"),
    enabled: user?.role === "ADMIN",
  });

  const adminUsersQuery = useQuery({
    queryKey: ["admin-users", token],
    queryFn: () => authedApi<{ users: User[] }>("/api/admin/users?limit=10"),
    enabled: user?.role === "ADMIN",
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (session: Session) => {
      dispatch(setSession(session));
      dispatch(setView(session.user.role === "ADMIN" ? "admin" : "home"));
      setToast({ type: "success", message: "Login berhasil" });
    },
    onError: (error: Error) =>
      setToast({ type: "error", message: error.message }),
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      dispatch(setView("login"));
      setToast({ type: "success", message: "Register berhasil. Silakan login." });
    },
    onError: (error: Error) =>
      setToast({ type: "error", message: error.message }),
  });

  const borrowMutation = useMutation({
    mutationFn: ({ bookId, days }: { bookId: number; days: number }) =>
      authedApi("/api/loans", {
        method: "POST",
        body: JSON.stringify({ bookId, days }),
      }),
    onMutate: async ({ bookId }) => {
      await queryClient.cancelQueries({ queryKey: ["books"] });
      await queryClient.cancelQueries({ queryKey: ["book", bookId] });
      const listKey = ["books", search, categoryId, minRating];
      const previousBooks = queryClient.getQueryData<{ books: Book[] }>(listKey);
      const previousDetail = queryClient.getQueryData<Book>(["book", bookId]);

      queryClient.setQueryData<{ books: Book[] }>(listKey, (old) =>
        old
          ? {
              books: old.books.map((book) =>
                book.id === bookId
                  ? {
                      ...book,
                      availableCopies: Math.max((book.availableCopies || 0) - 1, 0),
                    }
                  : book
              ),
            }
          : old
      );
      queryClient.setQueryData<Book>(["book", bookId], (old) =>
        old
          ? {
              ...old,
              availableCopies: Math.max((old.availableCopies || 0) - 1, 0),
            }
          : old
      );

      return { previousBooks, previousDetail, listKey, bookId };
    },
    onError: (error: Error, _vars, context) => {
      if (context?.previousBooks) {
        queryClient.setQueryData(context.listKey, context.previousBooks);
      }
      if (context?.previousDetail) {
        queryClient.setQueryData(["book", context.bookId], context.previousDetail);
      }
      setToast({ type: "error", message: error.message });
    },
    onSuccess: () => {
      setToast({ type: "success", message: "Buku berhasil dipinjam" });
      dispatch(clearCart());
      queryClient.invalidateQueries({ queryKey: ["my-loans"] });
      dispatch(setView("loans"));
    },
  });

  const reviewMutation = useMutation({
    mutationFn: (body: { bookId: number; star: number; comment: string }) =>
      authedApi("/api/reviews", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    onMutate: async (body) => {
      const key = ["book", body.bookId];
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Book>(key);
      if (previous) {
        queryClient.setQueryData<Book>(key, {
          ...previous,
          reviews: [
            {
              id: Date.now(),
              star: body.star,
              comment: body.comment,
              createdAt: new Date().toISOString(),
              user: user ? { id: user.id, name: user.name } : undefined,
            },
            ...(previous.reviews || []),
          ],
        });
      }
      return { previous, bookId: body.bookId };
    },
    onError: (error: Error, _body, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["book", context.bookId], context.previous);
      }
      setToast({ type: "error", message: error.message });
    },
    onSuccess: () => {
      setReviewBook(null);
      setToast({ type: "success", message: "Review berhasil ditambahkan" });
      queryClient.invalidateQueries({ queryKey: ["my-reviews"] });
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: (reviewId: number) =>
      authedApi(`/api/reviews/${reviewId}`, { method: "DELETE" }),
    onSuccess: () => {
      setToast({ type: "success", message: "Review berhasil dihapus" });
      queryClient.invalidateQueries({ queryKey: ["my-reviews"] });
    },
    onError: (error: Error) =>
      setToast({ type: "error", message: error.message }),
  });

  function requireAuth() {
    if (token && user) return true;
    dispatch(setView("login"));
    setToast({ type: "error", message: "Silakan login dulu" });
    return false;
  }

  function handleBorrow(book: Book, days = 7) {
    if (!requireAuth()) return;
    if ((book.availableCopies ?? 0) <= 0) {
      setToast({ type: "error", message: "Stok buku habis" });
      return;
    }
    borrowMutation.mutate({ bookId: book.id, days });
  }

  function handleAddToCart(book: Book) {
    if (!requireAuth()) return;
    dispatch(addToCart(book));
    setToast({ type: "success", message: "Buku masuk cart" });
  }

  function renderPage() {
    const books = booksQuery.data?.books || [];
    const categories = categoriesQuery.data?.categories || [];

    if (user?.role === "ADMIN") {
      return (
        <AdminLayout>
          <AdminPage
            overview={adminOverviewQuery.data}
            users={adminUsersQuery.data?.users || []}
            isLoading={adminOverviewQuery.isLoading || adminUsersQuery.isLoading}
            isError={adminOverviewQuery.isError || adminUsersQuery.isError}
          />
        </AdminLayout>
      );
    }

    if (!user && activeView === "login") {
      return (
        <LoginPage
          isPending={loginMutation.isPending}
          onLogin={(body) => loginMutation.mutate(body)}
          onRegisterClick={() => dispatch(setView("register"))}
        />
      );
    }

    if (!user && activeView === "register") {
      return (
        <RegisterPage
          isPending={registerMutation.isPending}
          onRegister={(body: RegisterPayload) => registerMutation.mutate(body)}
          onLoginClick={() => dispatch(setView("login"))}
        />
      );
    }

    if (activeView === "detail") {
      return (
        <div className="mx-auto w-[min(1352px,calc(100%-32px))] py-10 lg:w-[min(1352px,calc(100%-96px))]">
          <BookDetail
            book={detailQuery.data}
            relatedBooks={books}
            isLoading={detailQuery.isLoading}
            isError={detailQuery.isError}
            canReview={Boolean(token)}
            onBorrow={handleBorrow}
            onCart={handleAddToCart}
            onReview={(star, comment) => {
              if (selectedBookId) {
                reviewMutation.mutate({ bookId: selectedBookId, star, comment });
              }
            }}
            onDetail={(bookId) => dispatch(openBook(bookId))}
          />
        </div>
      );
    }

    if (activeView === "loans") {
      return (
        <div className="mx-auto w-[min(920px,calc(100%-32px))] py-10">
          <MyLoansPage
            loans={loansQuery.data?.loans || []}
            isLoading={loansQuery.isLoading}
            isError={loansQuery.isError}
            onReview={setReviewBook}
          />
        </div>
      );
    }

    if (activeView === "profile") {
      return (
        <div className="mx-auto w-[min(920px,calc(100%-32px))] py-10">
          <MyProfilePage
            user={profileQuery.data}
            isLoading={profileQuery.isLoading}
            isError={profileQuery.isError}
          />
        </div>
      );
    }

    if (activeView === "reviews") {
      return (
        <div className="mx-auto w-[min(920px,calc(100%-32px))] py-10">
          <ReviewsPage
            reviews={reviewsQuery.data?.reviews || []}
            search={search}
            isLoading={reviewsQuery.isLoading}
            isError={reviewsQuery.isError}
            onSearchChange={(value) => dispatch(setSearch(value))}
            onDelete={(reviewId) => deleteReviewMutation.mutate(reviewId)}
          />
        </div>
      );
    }

    if (activeView === "cart") {
      return (
        <div className="mx-auto w-[min(980px,calc(100%-32px))] py-10">
          <CartPage
            items={cartItems}
            onRemove={(bookId) => dispatch(removeFromCart(bookId))}
            onCheckout={() => dispatch(setView("checkout"))}
          />
        </div>
      );
    }

    if (activeView === "checkout" && user) {
      return (
        <div className="mx-auto w-[min(1080px,calc(100%-32px))] py-10">
          <CheckoutPage
            user={user}
            items={cartItems}
            onConfirm={(days) => {
              cartItems.forEach((book) => handleBorrow(book, days));
            }}
          />
        </div>
      );
    }

    return (
        <div className="mx-auto w-[min(1352px,calc(100%-32px))] py-10 lg:w-[min(1352px,calc(100%-96px))]">
        <BookListPage
          books={books}
          categories={categories}
          isLoading={booksQuery.isLoading || categoriesQuery.isLoading}
          isError={booksQuery.isError || categoriesQuery.isError}
          search={search}
          categoryId={categoryId}
          onSearchChange={(value) => dispatch(setSearch(value))}
          onCategoryChange={(value) => dispatch(setCategory(value))}
          onBorrow={handleBorrow}
          onCart={handleAddToCart}
          onDetail={(bookId) => dispatch(openBook(bookId))}
        />
      </div>
    );
  }

  if (!user && (activeView === "login" || activeView === "register")) {
    return (
      <>
        {renderPage()}
        <ToastMessage toast={toast} />
      </>
    );
  }

  return (
    <AppLayout>
      {renderPage()}
      <Dialog open={Boolean(reviewBook)} onOpenChange={() => setReviewBook(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Give Review</DialogTitle>
          </DialogHeader>
          {reviewBook && (
            <ReviewForm
              onSubmit={(star, comment) =>
                reviewMutation.mutate({ bookId: reviewBook.id, star, comment })
              }
            />
          )}
        </DialogContent>
      </Dialog>
      <ToastMessage toast={toast} />
    </AppLayout>
  );
}

function ToastMessage({ toast }: { toast: Toast }) {
  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-lg ${
        toast.type === "success" ? "bg-[#079455]" : "bg-[#D9206E]"
      }`}
    >
      {toast.message}
    </div>
  );
}
