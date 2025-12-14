'use client';
import { useState, useEffect } from 'react';
import BookForm from '@/components/BookForm';
import BookList from '@/components/BookList';
import UserForm from '@/components/UserForm';
import UserList from '@/components/UserList';
import LoanManager from '@/components/LoanManager';
import Statistics from '@/components/Statistics';
import ToastContainer from '@/components/ToastContainer';
import ReviewFormA from '@/components/ReviewFormA';
import ReviewList from '@/components/ReviewList';
import OpinionForm from '@/components/OpinionForm';
import OpinionList from '@/components/OpinionList';


export default function Home() {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loans, setLoans] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [opinions, setOpinions] = useState([]);
  const [toasts, setToasts] = useState([]);

  const addToast = ({ message, type = 'success', duration = 3000 }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem('library-books')) || [];
    const savedUsers = JSON.parse(localStorage.getItem('library-users')) || [];
    const savedLoans = JSON.parse(localStorage.getItem('library-loans')) || [];
    const savedReviews = JSON.parse(localStorage.getItem('library-reviews')) || [];

    setBooks(savedBooks);
    setUsers(savedUsers);
    setLoans(savedLoans);
    setReviews(savedReviews);
  }, []);

  useEffect(() => {
    localStorage.setItem('library-books', JSON.stringify(books));
  }, [books]);
  useEffect(() => {
    localStorage.setItem('library-users', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('library-loans', JSON.stringify(loans));
  }, [loans]);
  useEffect(() => {
    localStorage.setItem('library-reviews', JSON.stringify(reviews));
  }, [reviews]);


  useEffect(() => {
    const savedOpinions = JSON.parse(localStorage.getItem('library-opinions')) || [];
    setOpinions(savedOpinions);
  }, []);

  useEffect(() => {
    localStorage.setItem('library-opinions', JSON.stringify(opinions));
  }, [opinions]);


  const handleAddBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData,
      available: parseInt(bookData.total),
      total: parseInt(bookData.total),
    };
    setBooks(prev => [...prev, newBook]);
    addToast(`Book "${bookData.title}" added successfully!`, 'success');
  };

  const handleDeleteBook = (bookId) => {
    const book = books.find(b => b.id === bookId);
    if (book.available < book.total) {
      addToast('Cannot delete book — some copies are currently borrowed.', 'error');
      return;
    }
    setBooks(prev => prev.filter(b => b.id !== bookId));
    addToast('Book deleted successfully.', 'success');
  };

  const handleAddUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      registrationDate: new Date().toISOString(),
    };
    setUsers(prev => [...prev, newUser]);
    addToast(`User "${userData.name}" registered successfully!`, 'success');
  };

  const handleDeleteUser = (userId) => {
    const userLoans = loans.filter(l => l.userId === userId);
    if (userLoans.length > 0) {
      addToast('Cannot delete user with active book loans.', 'error');
      return;
    }
    setUsers(prev => prev.filter(u => u.id !== userId));
    addToast('User deleted successfully.', 'success');
  };

  const handleBorrowBook = (bookId, userId) => {
    const book = books.find(b => b.id === parseInt(bookId));
    const user = users.find(u => u.id === parseInt(userId));

    if (!book || !user) {
      addToast('Book or user not found.', 'error');
      return;
    }
    if (book.available <= 0) {
      addToast('Book not available.', 'error');
      return;
    }

    const userLoanCount = loans.filter(l => l.userId === user.id).length;
    if (userLoanCount >= 5) {
      addToast('User has reached the maximum loan limit of 5 books.', 'error');
      return;
    }

    const newLoan = {
      id: Date.now(),
      bookId: book.id,
      userId: user.id,
      loanDate: new Date().toISOString(),
    };
    setLoans(prev => [...prev, newLoan]);
    setBooks(prev => prev.map(b => b.id === book.id ? { ...b, available: b.available - 1 } : b));
    addToast(`"${book.title}" borrowed by ${user.name}.`, 'success');
  };

  const handleReturnBook = (loanId) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;

    setLoans(prev => prev.filter(l => l.id !== loanId));
    setBooks(prev => prev.map(b => b.id === loan.bookId ? { ...b, available: b.available + 1 } : b));
    addToast('Book returned successfully.', 'success');
  };

  const handleResetData = () => {
    setBooks([]);
    setUsers([]);
    setLoans([]);
    setReviews([]);
    localStorage.clear();
    addToast('All data has been reset.', 'success');
  };

  const handleAddReview = (review) => {
    setReviews(prev => [...prev, review]);
    addToast('Review submitted successfully!', 'success');
  };

  const handleDeleteReview = (id) => {
    setReviews(prev => prev.filter(r => r.id !== id));
    addToast('Review deleted.', 'success');
  }; // ADD THIS

  const handleAddOpinion = (opinionData) => {
    const newOpinion = {
      id: Date.now(),
      ...opinionData,
      date: new Date().toISOString(),
    };
    setOpinions(prev => [...prev, newOpinion]);
    addToast('Opinia została dodana!', 'success');
  };

  const handleDeleteOpinion = (id) => {
    setOpinions(prev => prev.filter(o => o.id !== id));
    addToast('Opinia została usunięta.', 'success');
  };


  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-mono text-gray-800 mb-2">
            Library Management System
          </h1>
        </div>

        <Statistics books={books} users={users} loans={loans} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
          <div className="space-y-8">
            <BookForm onAddBook={handleAddBook} />
            <BookList books={books} onDeleteBook={handleDeleteBook} />
          </div>

          <div className="space-y-8">
            <UserForm onAddUser={handleAddUser} existingUsers={users} />
            <UserList users={users} loans={loans} onDeleteUser={handleDeleteUser} />
          </div>
        </div>

        <LoanManager
          books={books}
          users={users}
          loans={loans}
          onBorrowBook={handleBorrowBook}
          onReturnBook={handleReturnBook}
        />

        <div>
          <ReviewFormA books={books} onAddReview={handleAddReview} />
          <ReviewList reviews={reviews} />

        </div>


        <div className="my-8">
          <OpinionForm books={books} onSubmit={handleAddOpinion} />
        </div>

        <div className="my-8">
          <OpinionList opinions={opinions} onDeleteOpinion={handleDeleteOpinion} />
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={handleResetData}
          className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors duration-200 font-mono"
        >
          Reset Data
        </button>
      </div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
