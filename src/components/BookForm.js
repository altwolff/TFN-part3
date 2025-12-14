import { useState, useRef, forwardRef, useImperativeHandle } from 'react';

const BookForm = forwardRef(({ onAddBook }, ref) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    total: ''
  });

  const [errors, setErrors] = useState({});
  const titleInputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    reset: () => {
      setFormData({
        title: '',
        author: '',
        isbn: '',
        genre: '',
        total: ''
      });
      setErrors({});
    },
    focusFirst: () => {
      titleInputRef.current?.focus();
    }
  }));

  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'title':
        if (!value.trim()) error = 'Title is required.';
        break;
      case 'author':
        if (!value.trim()) error = 'Author is required.';
        break;
      case 'isbn':
        if (!value.trim()) error = 'ISBN is required.';
        else if (!/^\d{13}$/.test(value)) error = 'ISBN needs to consist of 13 digits.';
        break;
      case 'genre':
        if (!value.trim()) error = 'Genre is required.';
        break;
      case 'total':
        if (!value || parseInt(value) <= 0) error = 'Total needs to be greater than 0.';
        break;
      default:
        break;
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      validateField(key, formData[key]);
      if (errors[key]) newErrors[key] = errors[key];
    });
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allValid = Object.keys(formData).every(key => {
      validateField(key, formData[key]);
      return !errors[key];
    });

    if (allValid) {
      onAddBook(formData);
      setFormData({
        title: '',
        author: '',
        isbn: '',
        genre: '',
        total: ''
      });
      setErrors({});
    }
  };

  return (
    <div className="border font-mono p-4 m-4 rounded-md">
      <h2 className="text-2xl font-bold text-gray-800">New Book</h2>
      <form onSubmit={handleSubmit} className="border border-gray-400 rounded-md p-2">
        <div>
          <label>Title *</label>
          <input
            ref={titleInputRef}
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`border border-gray-400 rounded-md m-2 ${errors.title ? 'border-red-500' : ''}`}
          />
          {errors.title && <div className="text-red-500 font-bold italic">{errors.title}</div>}
        </div>

        <div>
          <label>Author *</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`border border-gray-400 rounded-md m-2 ${errors.author ? 'border-red-500' : ''}`}
          />
          {errors.author && <div className="text-red-500 font-bold italic">{errors.author}</div>}
        </div>

        <div>
          <label>ISBN *</label>
          <input
            type="text"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={13}
            className={`border border-gray-400 rounded-md m-2 ${errors.isbn ? 'border-red-500' : ''}`}
          />
          {errors.isbn && <div className="text-red-500 font-bold italic">{errors.isbn}</div>}
        </div>

        <div>
          <label>Genre *</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`border border-gray-400 rounded-md m-2 ${errors.genre ? 'border-red-500' : ''}`}
          />
          {errors.genre && <div className="text-red-500 font-bold italic">{errors.genre}</div>}
        </div>

        <div>
          <label>No. of copies *</label>
          <input
            type="number"
            name="total"
            value={formData.total}
            onChange={handleChange}
            onBlur={handleBlur}
            min="1"
            className={`border border-gray-400 rounded-md m-2 ${errors.total ? 'border-red-500' : ''}`}
          />
          {errors.total && <div className="text-red-500 font-bold italic">{errors.total}</div>}
        </div>

        <button
          type="submit"
          className="bg-blue-400 text-white py-2 px-4 my-2 rounded-md hover:bg-blue-500 transition-colors duration-200"
        >
          Add book
        </button>
      </form>
    </div>
  );
});

export default BookForm;