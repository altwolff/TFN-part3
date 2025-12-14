'use client';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

export default function OpinionForm({ books, onSubmit }) {
    const today = new Date().toISOString().split('T')[0];

    const initialValues = {
        bookId: '',
        readerName: '',
        wouldRecommend: '',
        strengths: '',
        weaknesses: '',
        targetAudience: '',
    };

    const validationSchema = Yup.object({
        bookId: Yup.string().required('Book is required.'),
        readerName: Yup.string().min(2, 'At least 2 characters').required('Reader name is required.'),
        wouldRecommend: Yup.string().oneOf(['yes','no','maybe'], 'Required').required('Recommendation is required.'),
        strengths: Yup.string().min(5, 'Min 5 chars').max(300, 'Max 300 chars').required('Required.'),
        weaknesses: Yup.string().max(300, 'Max 300 chars'),
        targetAudience: Yup.string().oneOf(['children','teens','adults','all']).required('Required.'),
    });

    const handleSubmit = (values, { setSubmitting, resetForm }) => {
        const book = books.find(b => String(b.id) === values.bookId);
        onSubmit({
            ...values,
            bookTitle: book?.title || 'Unknown Book',
            id: Date.now(),
            date: new Date().toISOString(),
        });
        setTimeout(() => {
            resetForm();
            setSubmitting(false);
        }, 1000);
    };

    return (
        <div className="border font-mono p-4 m-4 rounded-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Reader Opinion</h2>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {({ isSubmitting, isValid }) => (
                    <Form className="space-y-4">
                        <div>
                            <label htmlFor="bookId" className="block text-sm font-medium text-gray-700 mb-1">Book *</label>
                            <Field as="select" name="bookId" id="bookId" className="border border-gray-400 rounded-md p-2 w-full">
                                <option value="">Select a book...</option>
                                {books.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
                            </Field>
                            <ErrorMessage name="bookId" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <div>
                            <label htmlFor="readerName" className="block text-sm font-medium text-gray-700 mb-1">Reader Name *</label>
                            <Field name="readerName" id="readerName" className="border border-gray-400 rounded-md p-2 w-full" />
                            <ErrorMessage name="readerName" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Would you recommend?</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-1">
                                    <Field type="radio" name="wouldRecommend" value="yes" /> Yes
                                </label>
                                <label className="flex items-center gap-1">
                                    <Field type="radio" name="wouldRecommend" value="no" /> No
                                </label>
                                <label className="flex items-center gap-1">
                                    <Field type="radio" name="wouldRecommend" value="maybe" /> Maybe
                                </label>
                            </div>
                            <ErrorMessage name="wouldRecommend" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <div>
                            <label htmlFor="strengths" className="block text-sm font-medium text-gray-700 mb-1">Strengths *</label>
                            <Field as="textarea" name="strengths" id="strengths" maxLength="300" className="border border-gray-400 rounded-md p-2 w-full" />
                            <div className="text-sm text-gray-500"></div>
                            <ErrorMessage name="strengths" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <div>
                            <label htmlFor="weaknesses" className="block text-sm font-medium text-gray-700 mb-1">Weaknesses</label>
                            <Field as="textarea" name="weaknesses" id="weaknesses" maxLength="300" className="border border-gray-400 rounded-md p-2 w-full" />
                            <ErrorMessage name="weaknesses" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <div>
                            <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700 mb-1">Target Audience *</label>
                            <Field as="select" name="targetAudience" id="targetAudience" className="border border-gray-400 rounded-md p-2 w-full">
                                <option value="">Select audience...</option>
                                <option value="children">Children</option>
                                <option value="teens">Teens</option>
                                <option value="adults">Adults</option>
                                <option value="all">All</option>
                            </Field>
                            <ErrorMessage name="targetAudience" component="div" className="text-red-500 italic font-bold mt-1" />
                        </div>

                        <button
                            type="submit"
                            disabled={!isValid || isSubmitting}
                            className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                                isValid && !isSubmitting ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit Opinion'}
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
}
