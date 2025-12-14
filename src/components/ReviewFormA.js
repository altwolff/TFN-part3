'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import StarRating from './StarRating';

export default function ReviewFormA({ books, onAddReview }) {
  const today = new Date().toISOString().split('T')[0];

  const formik = useFormik({
    initialValues: {
      bookId: '',
      userName: '',
      rating: 0,
      reviewText: '',
      recommended: false,
      dateRead: ''
    },
    validationSchema: Yup.object({
      bookId: Yup.string().required('Book is required.'),
      userName: Yup.string().min(2, 'Min 2 chars').max(50, 'Max 50 chars').required('Required.'),
      rating: Yup.number().min(1, 'Select rating').max(5).required('Required.'),
      reviewText: Yup.string().min(10, 'Min 10 chars').max(500, 'Max 500 chars').required('Required.'),
      recommended: Yup.boolean(),
      dateRead: Yup.date().max(today, 'Cannot be in the future').nullable()
    }),
    onSubmit: (values, { resetForm, setSubmitting }) => {
      setTimeout(() => {
        const book = books.find(b => String(b.id) === values.bookId);
        onAddReview({
          ...values,
          id: Date.now(),
          date: new Date().toISOString(),
          bookTitle: book?.title || 'Unknown Book',
        });
        resetForm();
        setSubmitting(false);
      }, 1500);
    }
  });

  return (
    <div className="border font-mono p-4 m-4 rounded-md">
      <h2 className="text-2xl font-bold text-gray-800">Add a Review</h2>

      <form onSubmit={formik.handleSubmit} className="border border-gray-400 rounded-md p-4 mt-2">

        <div className="mb-4">
          <label className="block">Book *</label>
          <select
            name="bookId"
            value={formik.values.bookId}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full border border-gray-400 rounded-md p-2 ${formik.touched.bookId && formik.errors.bookId ? 'border-red-500' : ''
              }`}
          >
            <option value="">Select a book...</option>
            {books.map(b => (
              <option key={b.id} value={b.id}>{b.title}</option>
            ))}
          </select>
          {formik.touched.bookId && formik.errors.bookId && (
            <div className="text-red-500 italic font-bold">{formik.errors.bookId}</div>
          )}
        </div>

        <div className="mb-4">
          <label className="block">Reviewer Name *</label>
          <input
            type="text"
            name="userName"
            value={formik.values.userName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full border border-gray-400 rounded-md p-2 ${formik.touched.userName && formik.errors.userName ? 'border-red-500' : ''
              }`}
          />
          {formik.touched.userName && formik.errors.userName && (
            <div className="text-red-500 italic font-bold">{formik.errors.userName}</div>
          )}
        </div>

        <div className="mb-4">
          <label className="block">Rating *</label>
          <StarRating value={formik.values.rating} onChange={val => formik.setFieldValue('rating', val)} />
          {formik.touched.rating && formik.errors.rating && (
            <div className="text-red-500 italic font-bold">{formik.errors.rating}</div>
          )}
        </div>

        <div className="mb-4">
          <label className="block">Review Text *</label>
          <textarea
            name="reviewText"
            maxLength="500"
            value={formik.values.reviewText}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`w-full border border-gray-400 rounded-md p-2 ${formik.touched.reviewText && formik.errors.reviewText ? 'border-red-500' : ''
              }`}
          />
          <div className="text-sm text-gray-500">{formik.values.reviewText.length}/500</div>
          {formik.touched.reviewText && formik.errors.reviewText && (
            <div className="text-red-500 italic font-bold">{formik.errors.reviewText}</div>
          )}
        </div>

        <div className="mb-4 flex items-center gap-2">
          <input
            type="checkbox"
            name="recommended"
            checked={formik.values.recommended}
            onChange={formik.handleChange}
          />
          <label>Recommended?</label>
        </div>

        <div className="mb-4">
          <label className="block">Date Read</label>
          <input
            type="date"
            name="dateRead"
            max={today}
            value={formik.values.dateRead}
            onChange={formik.handleChange}  // getFieldProps
            onBlur={formik.handleBlur}
            className="w-full border border-gray-400 rounded-md p-2"
          />
        </div>

        <button
          type="submit"
          disabled={!formik.isValid || formik.isSubmitting}
          className="bg-blue-400 text-white py-2 px-4 rounded-md hover:bg-blue-500 transition-colors duration-200"
        >
          {formik.isSubmitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}