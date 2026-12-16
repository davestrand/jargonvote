import React from 'react';
import { Form, useForm } from '@void/react';

interface CreateJargonInput {
  phrase: string;
  description?: string;
}

const defaults: Record<string, unknown> = {
  phrase: '',
  description: '',
};

export default function AddPage() {
  const form = useForm('/add?save', defaults, {
    onSuccess: () => {
      window.location.href = '/';
    },
  });

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2>Add New Jargon</h2>
      <Form form={form}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="phrase" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Phrase *
          </label>
          <input
            id="phrase"
            name="phrase"
            type="text"
            placeholder="e.g., synergy"
            required
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {form.errors.phrase && <span style={{ color: 'red', fontSize: '0.875rem' }}>{form.errors.phrase}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Description (optional)
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Why is this jargon annoying?"
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', minHeight: '120px' }}
          />
          {form.errors.description && <span style={{ color: 'red', fontSize: '0.875rem' }}>{form.errors.description}</span>}
        </div>

        <div>
          <button
            type="submit"
            disabled={form.pending}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            {form.pending ? 'Adding...' : 'Add Jargon'}
          </button>
          <a href="/" style={{ marginLeft: '1rem' }}>
            Cancel
          </a>
        </div>
      </Form>
    </div>
  );
}
